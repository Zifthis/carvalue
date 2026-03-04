import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { Observable } from "rxjs";
import { UsersService } from "../users.service";
import { handleRetry } from "@nestjs/typeorm";

@Injectable()
export class CurrentUserIntercptor implements NestInterceptor {
    constructor(private userServices: UsersService) { }

    async intercept(context: ExecutionContext, handler: CallHandler) {
        const request = context.switchToHttp().getRequest();
        const { userId } = request.session || {};

        if (userId) {
            const user = await this.userServices.findOne(userId);
            request.currentUser = user;
        }

        return handler.handle();
    }


}