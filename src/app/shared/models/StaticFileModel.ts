export interface IStaticFileRes {
  Status: boolean;
  Message: string;
  Result: Result[];
}

export interface Result {
  Id: number;
  Title: string;
  Slug: string;
  ContentHtml: string;
  UpdatedAt: string;
}

export interface IStaticFileReq {
  Id: number;
  Title: string;
  ContentHtml: string;
}

export const initStaticFile: IStaticFileReq = {
  Id: 0,
  Title: '',
  ContentHtml: '',
};
