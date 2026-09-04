// import pool from "../config/db.js";
// export const validateUserLogin = (email) => {
//     console.log("email",email)
//   try {
//     const user=pool.query[
//       ("SELECT id, email, password from users where email=$1 RETURNING id,email,password",
//       email)
//     ];
//     console.group("user",user)
//     return user;
//   } catch (error) {
//     console.error("SQL QUery error",error)
//   }
// };
import pool from "../config/db.js";

export const validateUserLogin = async (email) => {
  try {
    const result = await pool.query(
        "SELECT id, email FROM users WHERE email = $1",
        [email]
    );
    //     const user=pool.query[
    //   ("SELECT id, email, password from users where email=$1 RETURNING id,email,password",
    //   email)
    // ];
    // const result=await pool.query("SELECT * from users");
    return result.rows[0]; // undefined if no match
  } catch (error) {
    console.error("SQL query error", error);
    throw error;
  }
};
