import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import DocsEntity from "../docs/docs.entity";

@Entity({name: "users"})
export class User {

    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column()
    username: string

    @Column()
    password: string

    @OneToMany(() => DocsEntity, docs => docs.user)
    documents: DocsEntity[]
}