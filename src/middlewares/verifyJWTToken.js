import { createRemoteJWKSet, jwtVerify } from "jose";
import { env } from "../config/env.config.js";
import { UNAUTHORIZED as ERROR_CODE } from "../constants/errorCodes.js";
import { UNAUTHORIZED_MISSING, UNAUTHORIZED_NO_TOKEN, UNAUTHORIZED_INVALID_TOKEN } from "../constants/messages.js";

// Verifies the Auth0-style JWT sent as `Authorization: Bearer <token>`.
//
// Behaviour change vs. the original file: a token that fails verification
// now results in a 401 instead of silently continuing to `next()`.
export async function verifyJWTToken(request, response, next) {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
        return response.status(401).send({ message: UNAUTHORIZED_MISSING });
    }

    const jwtToken = authHeader.split(" ")[1];

    if (!jwtToken) {
        return response.status(401).send({ message: UNAUTHORIZED_NO_TOKEN });
    }

    try {
        const JWKS = createRemoteJWKSet(new URL(`${env.CLIENT_BASE_URL}/api/auth/jwks`));
        await jwtVerify(jwtToken, JWKS);
    } catch (error) {
        console.error(error);
        return response.status(401).send({
            success: false,
            message: UNAUTHORIZED_INVALID_TOKEN,
            error: { code: ERROR_CODE },
        });
    }

    return next();
}

export default verifyJWTToken;
