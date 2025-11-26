import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm"
import { User } from "../user/user.entity"

@Entity("docs")
export default class Docs {

    @PrimaryGeneratedColumn("uuid")
    id: string        

    @Column()
    title: string   

    @Column({unique: true})
    slug: string

    @Column()
    content: string 
    
    @Column({type: "timestamp", default: () => "CURRENT_TIMESTAMP"})
    createdAt: Date 

    @Column({type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP"}) 
    updatedAt: Date 

    @ManyToOne(() => User, user => user.documents)
    user: User
}