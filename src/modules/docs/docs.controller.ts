import { Body, Controller, Get, Param, Post, Req, UseGuards } from "@nestjs/common";
import { DocsService } from "./docs.service";
import { JwtAuthGuard } from "src/common/guards/jwt.guard";
import { DocsDto } from "./dto/docs.dto";
import type { Request } from 'express'

@Controller("docs")
export class DocsController {

    constructor(
        private readonly docsService: DocsService
    ){}

    @Post()
    @UseGuards(JwtAuthGuard)
    async createDocs(
        @Body() docsDto: DocsDto,
        @Req() req: Request
    ){
        return this.docsService.createDocs(docsDto, req)        
    }

    @Get(":slug")
    async getDocs(@Param("slug") slug: string){
        return this.docsService.findDocs(slug)
    }

    @Get()
    async getAllSlugs(){
        return this.docsService.getAllSlugs()
    }

    @Get("user/:userId")
    async getDocsByUser(@Param("userId") userId: string){
        return this.docsService.findDocsByUser(userId)
    }
}
