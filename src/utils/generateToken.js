import JWT from "jsonwebtoken"; export const jwtToken = (id, email, role) => { return JWT.sign({ id, email, role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRY }); };
