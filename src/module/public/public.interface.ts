export interface ITechnicianParams {
  id: string;
}

export interface ITechnicianQuery {
  page?: string;
  limit?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  searchTerm?: string;
  location?: string;
  minRate?: string;
  maxRate?: string;
  experience?: string;
  skills?: string;
}
export interface IServiceQuery {
    page?: string;
    limit?: string;
    sortBy?: string;
    sortOrder?: "asc" | "desc";

    searchTerm?: string;
    categoryId?: string;
    location?: string;
    rating?: string;
}