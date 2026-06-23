import jwt from 'jsonwebtoken';

export const generateJWT = (userId, res) => {
  const payload = { id: userId };
  const token = jwt.sign(payload, process.env.JWT, {
    expiresIn: process.env.JWTAGE || '7d',
  });
  res.cookie('jwt', token, {
    httpOnly: true,
    secure: process.env.NODR_ENV === 'production',
    samesite: 'strict',
    maxeAge: 1000 * 60 * 60 * 24 * 7,
  });
  return token;
};
