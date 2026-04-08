import express from "express";
import type { Router } from "express";
import AuthenticationController from "./auth.controller";
import { isAuthorized, isLoggedIn, isVerified } from "./auth.middlware";
import SignupSchema from "./dto/signupSchema.dto";
import validate from "../../common/middleware/validate.middleware";
import LoginSchema from "./dto/loginSchema.dto";
import verifyEmailSchema from "./dto/verifyEmailSchema.dto";
import sendVerifyEmailSchema from "./dto/sendVerifyEmailSchema";

const authRouter: Router = express.Router();
const AuthHandler = new AuthenticationController();

authRouter.post("/register", validate(SignupSchema, "body"), AuthHandler.handleSignUp.bind(AuthHandler));
authRouter.post("/login", validate(LoginSchema, "body"), AuthHandler.handlerLogin.bind(AuthHandler));
authRouter.get("/me", isLoggedIn, isVerified, AuthHandler.handleUser.bind(AuthHandler));

authRouter.get("/send-verify-email", isLoggedIn, validate(sendVerifyEmailSchema, "query"), AuthHandler.handleSendVerifyEmail.bind(AuthHandler));
authRouter.get("/verify-email",validate(verifyEmailSchema, "query"), AuthHandler.handleVerifyEmail.bind(AuthHandler));

// test route:
authRouter.get("/test-route",isLoggedIn, isAuthorized("ADMIN"), AuthHandler.testRoute.bind(AuthHandler));


// authRouter.put("/logout");

export default authRouter;
