export const register = async (req, res) => {
  const { firstName, lastName, email, password, age } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await Student.create({
    firstName,
    lastName,
    email,
    password: hashedPassword,
    age
  });

  // 👇 YE PART YAHAN ADD KARNA HAI
  const { password: _, ...safeUser } = user._doc;

  res.json(safeUser);
};