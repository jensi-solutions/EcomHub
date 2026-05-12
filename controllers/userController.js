import { User } from "../model/index.js";

export const createUser = async(req, res) => {
    try {
        const { first_name, last_name, email, phone_number, address, city, state, country, zip_code, gender} = req.body;
        const userData = { first_name, last_name, email, phone_number, address, city, state, country, zip_code, gender}
        const user = await User.create(userData);

        return res.status(200).json({success: true, message: "User created successfully.", data: userData})
    } catch (error) {
        return res.status(500).json({success: false, message: "Internal server error", data: {}})
    }
}