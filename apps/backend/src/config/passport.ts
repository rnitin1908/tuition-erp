import passport from 'passport';
import { Strategy as GoogleStrategy, Profile } from 'passport-google-oauth20';
import { config } from './env';
import { User } from '../models/User.model';
import { UserRole, UserStatus } from '@tuition-erp/shared';

// Only initialize Google OAuth if credentials are provided
if (config.google.clientId && config.google.clientSecret) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: config.google.clientId,
        clientSecret: config.google.clientSecret,
        callbackURL: config.google.callbackUrl,
      },
      async (accessToken, refreshToken, profile: Profile, done) => {
        try {
          // Check if user exists
          const email = profile.emails?.[0]?.value;
          
          if (!email) {
            return done(new Error('No email found from Google profile'), undefined);
          }

          let user = await User.findOne({ email });

          if (user) {
            // User exists, return user
            return done(null, user);
          }

          // Create new user with Google profile
          const names = profile.displayName?.split(' ') || [];
          user = await User.create({
            email,
            password: '', // No password for OAuth users
            firstName: names[0] || profile.name?.givenName || 'User',
            lastName: names.slice(1).join(' ') || profile.name?.familyName || '',
            role: UserRole.PARENT, // Default role for OAuth users
            status: UserStatus.ACTIVE,
            isEmailVerified: true, // Google accounts are pre-verified
          });

          done(null, user);
        } catch (error) {
          done(error as Error, undefined);
        }
      }
    )
  );
  console.log('✅ Google OAuth configured');
} else {
  console.log('⚠️  Google OAuth not configured (missing credentials)');
}

passport.serializeUser((user: any, done) => {
  done(null, user._id);
});

passport.deserializeUser(async (id: string, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

export default passport;
