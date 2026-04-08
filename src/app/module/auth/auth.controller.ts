import type { Request, Response } from "express"
import db from "../../../db";
import { users } from "../../../db/schema";
import { eq } from "drizzle-orm";
import { generateAccessToken, generateRefreshToken, hashPassword, verifyPassword } from "./auth.utilities";
import ApiError from "../../common/utilities/api-error";
import ApiResponse from "../../common/utilities/api-response";
import generateToken from "../../common/utilities/generate-token";
import EmailService from "../../common/config/email";

class AuthenticationController {
    public async handleSignUp(req: Request, res: Response) {
        const { firstName, email, lastName, password } = req.body;

        const findEmail = await db.select().from(users).where(eq(users.email, email));

        if (findEmail.length >= 1) {
            throw ApiError.conflict("This email is already exist in the database...")
        }
        const { hash, salt } = hashPassword(password)

        const [result] = await db.insert(users).values({
            firstName,
            lastName,
            email,
            salt,
            password: hash
        }).returning({ id: users.id });

        if (!result) throw ApiError.internalServerError("Database cannot create user...")

        return ApiResponse.created(res, "user has been created successfully", { id: result?.id })
    }

    public async handlerLogin(req: Request, res: Response) {
        const { email, password } = req.body;

        const [userSelect] = await db.select().from(users).where(eq(users.email, email));

        if (!userSelect) return ApiError.notfound(`user with email ${email} does not exists`)

        const hash = verifyPassword(password, userSelect.salt!, userSelect.password!)

        if (!hash) return ApiError.badRequest("email or password is incorrect")

        if (!userSelect.emailVerified) throw ApiError.unauthorized("Email is not verified...");

        const accessToken = generateAccessToken({ id: userSelect.id })
        const refreshToken = generateRefreshToken({ id: userSelect.id })

        const updatedUser = await db.update(users).set({ refreshToken }).where(eq(users.email, email));

        if (!updatedUser) throw ApiError.internalServerError("Database cannot update user...")

        return ApiResponse.ok(res, "User has been logged in successfully...", { accessToken: accessToken!, refreshToken: refreshToken! })
    }

    public async handleSendVerifyEmail(req: Request, res: Response) {
        const email = String(req.query.email);
        const [checkUserEmail] = await db.select().from(users).where(eq(users.email, email));

        if (!checkUserEmail) {
            throw ApiError.notfound("User not found...");
        } else if (checkUserEmail.emailVerified) {
            throw ApiError.badRequest("Email is already verified...");
        }

        const token = generateToken().hash;
        const [sendToken] = await db.update(users).set({
            verifyEmailToken: token
        }).where(eq(users.id, checkUserEmail.id)).returning({ id: users.id });

        if (!sendToken) throw ApiError.internalServerError("Database cannot update user...")

        // TODO: send the email to the user with token (magic link)....
        const emailResult = await EmailService.sendEmailForVerificationAccount(checkUserEmail.email!, {
            verificationUrl: `${process.env.FRONTEND_URL}/verify-email?token=${token}&id=${checkUserEmail.id}`
        })

        if (!emailResult) throw ApiError.badRequest("Email cannot be sent...")

        return ApiResponse.ok(res, "Verify email has been sent successfully...")
    }

    public async handleVerifyEmail(req: Request, res: Response) {
        const { verifytoken, id } = req.query;

        const userId = String(id);

        console.log("userid", userId)
        console.log("verifytoken", verifytoken)

        const [user] = await db
            .select()
            .from(users)
            .where(eq(users.id, userId));

        if (!user) {
            throw ApiError.unauthorized("Unauthorized request...");
        }

        if (user && user.emailVerified) throw ApiError.badRequest("Email is already verified...");

        if (user && user.verifyEmailToken !== verifytoken) throw ApiError.unauthorized("Unauthorized request...");

        const [updateEmail] = await db.update(users).set({
            emailVerified: true,
            verifyEmailToken: null
        }).where(eq(users.id, userId)).returning({ id: users.id });

        if (!updateEmail) throw ApiError.internalServerError("Database cannot update user...");

        return ApiResponse.ok(res, "Email has been verified successfully...", { id: updateEmail.id });
    }

    public async handleUser(req: Request, res: Response) {
        //@ts-ignore
        const { id } = req.user! as UserTokenPayload;

        const [userResult] = await db.select().from(users).where(eq(users.id, id));

        return ApiResponse.ok(res, "User has been fetched successfully...", {
            firstName: userResult?.firstName,
            lastName: userResult?.lastName,
            email: userResult?.email
        })
    }

    public async testRoute(req: Request, res: Response) {
        // EmailService.sendEmailForVerificationAccount("syedaliquadri100@gmail.com", {verificationUrl: "https://www.google.com"})
        ApiResponse.noContent(res);
    }
}

export default AuthenticationController;