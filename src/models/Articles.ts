export interface CreateArticleBody {
  article_id: number;
  title: string;
  summary: string;
  content: string;
  status?: string;
}

export interface UpdateArticleBody {
  title?: string;
  summary?: string;
  content?: string;
  status?: string;
}
