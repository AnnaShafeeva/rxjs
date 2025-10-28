import { Injectable } from "@nestjs/common";
import {
  firstValueFrom,
  toArray,
  from,
  map,
  take,
  Observable,
} from "rxjs";
import axios from "axios";

@Injectable()
export class RxjsService {
  private readonly githubURL = "https://api.github.com/search/repositories?q=";
  private readonly gitlabURL = "https://gitlab.com/api/v4/projects?search=";

  private getGithub(text: string, count: number): Observable<GithubRepository[]> {
    return from(axios.get(`${this.githubURL}${text}&per_page=${count}`)).pipe(
      map((res: { data: GithubApiResponse }) => res.data.items),
      take(count),
    );
  }

   private getGitlab(text: string, count: number): Observable<GitlabRepository[]> {
    return from(axios.get(`${this.gitlabURL}${text}&per_page=${count}`))
      .pipe(
        map((res: { data: GitlabRepository[] }) => res.data),
        take(count),
      );
  }

  async searchRepositories(text: string, hub: string, count: number): Promise<GithubRepository[] | GitlabRepository[]> {
    if (hub === "github") {
      return await firstValueFrom(this.getGithub(text, count));
    } else {
      return await firstValueFrom(this.getGitlab(text, count));
    }
  }
}