import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { jwtVerify } from 'jose';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { RequestWithUser } from './interfaces/request-with-user.interface';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const authorizationHeader = request.headers.authorization;

    if (!authorizationHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Bearer token is missing');
    }

    const token = authorizationHeader.replace('Bearer ', '');
    const secret = this.configService.get<string>('JWT_SECRET', 'super-secret-key');

    try {
      const encodedSecret = new TextEncoder().encode(secret);
      const { payload } = await jwtVerify(token, encodedSecret);

      request.user = {
        sub: Number(payload.sub),
        email: String(payload.email),
      };

      return true;
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
