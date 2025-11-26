import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import DocsEntity from "./docs.entity";
import { Repository } from "typeorm";
import { User } from "../user/user.entity";
import { DocsDto } from "./dto/docs.dto";

@Injectable()
export class DocsService {
    constructor(
        @InjectRepository(DocsEntity) private readonly docsRepository: Repository<DocsEntity>        
    ){}

    async findDocs(slug: string){
        return this.docsRepository.findOne({ where: { slug } })
    }

    // create a doc and associate it with the authenticated user
    async createDocs({ title, slug, content }: DocsDto, req: any) {
        const userId = req.user?.id;
        if (!userId) {
            throw new Error('User not authenticated');
        }

        const newDoc = this.docsRepository.create({
            title,
            slug,
            content,
            user: { id: userId } as User,
        } as Partial<DocsEntity>);

        return this.docsRepository.save(newDoc);
    }

    async getAllSlugs(){
        return this.docsRepository.find({ select: ["slug"] })
    }

    // fetch all documents for a given user id
    async findDocsByUser(userId: string){
        return this.docsRepository.find({ where: { user: { id: userId } } })
    }
}