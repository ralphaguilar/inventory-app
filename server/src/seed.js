import 'dotenv/config';
import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main(){
  const email = 'admin@example.com';
  const passwordPlain = 'Admin123_';
  const hash = await bcrypt.hash(passwordPlain, 10);

  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    user = await prisma.user.create({ data: { email, password: hash, role: 'ADMIN' } });
    console.log('Created admin:', email, 'password:', passwordPlain);
  } else if (user.role !== 'ADMIN') {
    user = await prisma.user.update({ where: { id: user.id }, data: { role: 'ADMIN' } });
    console.log('Promoted existing user to ADMIN:', email);
  } else {
    console.log('Admin already exists:', email);
  }
}

main().then(()=>process.exit(0)).catch(e => { console.error(e); process.exit(1); });
