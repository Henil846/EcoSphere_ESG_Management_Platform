const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/db");

// Define the User model — this is like mongoose.Schema + mongoose.model combined
const User = sequelize.define("User", {
  // id is auto-created as AUTO_INCREMENT PRIMARY KEY (replaces MongoDB's _id)

  name: {
    type: DataTypes.STRING,      // VARCHAR(255) — like { type: String }
    allowNull: false,            // like { required: true }
  },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,             // like { match: /email-regex/ }
    },
  },

  phone: {
    type: DataTypes.STRING(10),
    unique: true,
    allowNull: true,
    validate: {
      is: /^[0-9]{10}$/,        // like { match: /^[0-9]{10}$/ }
    },
  },

  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  role: {
    type: DataTypes.ENUM(        // like { enum: [...] }
      "Client",
      "Builder",
      "Labourer",
      "Skilled-Labourer",
      "Dealer",
      "Contractor"
    ),
    allowNull: false,
  },

  location: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: "users",            // explicit table name (like collection name in MongoDB)
  timestamps: true,              // auto adds createdAt & updatedAt columns
});

module.exports = User;