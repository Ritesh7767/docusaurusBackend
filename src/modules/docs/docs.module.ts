import { Module } from "@nestjs/common";
import { DocsService } from "./docs.service";
import { DocsController } from "./docs.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import DocsEntity from "./docs.entity";

@Module({
    imports: [TypeOrmModule.forFeature([DocsEntity])],
    providers: [DocsService],
    controllers: [DocsController],
})
export class DocsModule {}