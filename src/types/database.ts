export interface QueryResult<T> {
  rows: T[];
  rowCount: number;
}

export interface TransactionQuery {
  text: string;
  params?: any[];
}