import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

const AuthMiddleware = (req, res, next) => {
    try {
        const authHeaders = req.headers.authorization;
        console.log(req.headers);
        if(!authHeaders) {
            return res.status(401).json({message: "No token found"});
        }
        const token = authHeaders.split(" ")[1];
        const decoded = jwt.verify(token, JWT_SECRET);

        req.user = decoded;
        next();
    } catch(error) {
        return res.status(401).json({error: error.message});
    }
}

export default AuthMiddleware;
