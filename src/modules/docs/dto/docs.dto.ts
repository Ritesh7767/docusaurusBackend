import { IsString, MinLength } from 'class-validator';

export class DocsDto {
    @IsString()
    @MinLength(1)
    title: string;

    @IsString()
    @MinLength(1)
    slug: string;

    @IsString()
    @MinLength(1)
    content: string;
}