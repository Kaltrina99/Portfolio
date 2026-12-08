import { IconType } from "react-icons";

export interface IServices
{
    title:string;
    about:string;
    Icon:IconType;
}


export interface IProject{
    name:string;
    description:string;
    image_path?:string;
    deployed_url?:string;
    github_url?:string;
    category:Category[];
    tag:string[];
}

export interface IGithubRepository {
    name: string;
    description?: string;
    url: string;
}

export type Category=".NET Core"|"React"|"Next"|"Challenges"