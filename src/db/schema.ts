import { pgTable, uuid, varchar, text, boolean, timestamp, pgEnum } from "drizzle-orm/pg-core";

const roleEnum = pgEnum("role", ["USER", "ADMIN"]);

const users = pgTable("users", {
    id: uuid("id").primaryKey().defaultRandom(),

    firstName: varchar("first_name", { length: 50 }).notNull(),
    lastName: varchar("last_name", { length: 50 }),

    email: varchar("email", { length: 255 }).unique(),
    emailVerified: boolean("email_verified").default(false),
    role: roleEnum().default("USER").notNull(),

    password: text("password"),
    salt: text("salt"),

    refreshToken: text("refresh_token"),
    verifyEmailToken: text("verify_email_token"),
    forgetPasswordToken: text("forget_password_token"),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export { users }