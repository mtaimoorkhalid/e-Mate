import bcrypt from "bcrypt";
import UserModel from "../../model/user/index.js";

const UserController = {
  get: async (req, res) => {
    try {
      const user = await UserModel.findAll({
        attributes: { exclude: ["password"] },
      });
      return res.json({ message: "Got All Users", user });
    } catch (error) {
      return res.status(400).json({ message: "Server Error", error });
    }
  },
  update: async (req, res) => {
    try {
      const { name, email, password, role, phone, address } = req.body;
      const user = await UserModel.findOne({ where: { id: req.user.id } });
      if (!user) {
        return res.status(404).json({ message: "User Not Found" });
      }
      user.name = name;
      user.email = email;
      if (password) user.password = await bcrypt.hash(password, 10);
      user.role = role;
      user.phone = phone;
      user.address = address;
      await user.save();
      return res.json({
        message: `Updated the user details with id: ${req.user.id}`,
      });
    } catch (error) {
      return res.status(400).json({ message: "Server Error", error });
    }
  },
  delete: async (req, res) => {
    try {
      const user = await UserModel.findOne({ where: { id: req.user.id } });
      if (!user) {
        return res.status(404).json({ message: "User Not Found" });
      }
      await user.destroy();
      return res.json({
        message: `Deleted the user details with id: ${req.user.id}`,
      });
    } catch (error) {
      return res.status(400).json({ message: "Server Error", error });
    }
  },
  getOne: async (req, res) => {
    try {
      const { user } = req.params;
      const user1 = await UserModel.findOne({
        where: { id: user },
        attributes: { exclude: ["password"] },
      });
      if (!user1) {
        return res.status(404).json({ message: "User Not Found" });
      }

      const fullUrl =
        req.protocol +
        "://" +
        req.get("host") +
        "/" +
        user1.profilePicture.replace(/\\/g, "/");

      return res.json({ message: "Got the User", user1, fullUrl });
    } catch (error) {
      return res.status(400).json({ message: "Server Error", error });
    }
  },
};

export default UserController;
