import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        ExtractJwt.fromAuthHeaderAsBearerToken(),
        ExtractJwt.fromExtractors([
          (req: any) => {
            if (req?.cookies?.accessToken) {
              return req.cookies.accessToken;
            }
            return null;
          },
        ]),
      ]),
      ignoreExpiration: false,
      secret: process.env.JWT_SECRET || 'default_jwt_secret',
    });
  }

  validate(payload: any): any {
    return { id: payload.id, username: payload.username };
  }
}
