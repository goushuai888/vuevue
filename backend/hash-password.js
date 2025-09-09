const bcrypt = require('bcrypt');

const password = 'admin123';
const saltRounds = 10;

bcrypt.hash(password, saltRounds, (err, hash) => {
  if (err) {
    console.error('生成密码哈希失败:', err);
  } else {
    console.log('密码:', password);
    console.log('哈希:', hash);
  }
});