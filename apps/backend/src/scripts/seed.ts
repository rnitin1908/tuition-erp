import { connectDatabase, disconnectDatabase } from '../config/database';
import { User } from '../models/User.model';
import { hashPassword } from '../utils/password';
import { UserRole, UserStatus } from '@tuition-erp/shared';

async function seed() {
  try {
    console.log('🌱 Starting database seed...');
    
    await connectDatabase();

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@tuitionerp.com' });
    
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists');
    } else {
      // Create admin user
      const hashedPassword = await hashPassword('admin123');
      
      await User.create({
        email: 'admin@tuitionerp.com',
        password: hashedPassword,
        firstName: 'Super',
        lastName: 'Admin',
        phone: '+1234567890',
        role: UserRole.SUPER_ADMIN,
        status: UserStatus.ACTIVE,
        isEmailVerified: true,
      });

      console.log('✅ Super Admin user created successfully');
      console.log('📧 Email: admin@tuitionerp.com');
      console.log('🔐 Password: admin123');
    }

    console.log('✅ Seed completed successfully');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await disconnectDatabase();
  }
}

seed();
