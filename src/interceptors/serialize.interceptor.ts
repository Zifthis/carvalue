import { CallHandler, ExecutionContext, NestInterceptor, UseInterceptors } from "@nestjs/common";
import { plainToClass } from "class-transformer";
import { map, Observable } from "rxjs";


interface ClassConstructor {
    new(...args: any[]): {}
}

export function Serialize(dto: ClassConstructor) {
    return UseInterceptors(new SerializeInterceptor(dto));
}

export class SerializeInterceptor implements NestInterceptor {
    constructor(private dto: any) { }

    intercept(context: ExecutionContext, handler: CallHandler): Observable<any> {
        //console.log('im running before the handler', context);
        return handler.handle().pipe(
            map((data: any) => {
                //console.log('im running before the response is sent out', context);

                return plainToClass(this.dto, data, { excludeExtraneousValues: true })
            })
        );
    }


}