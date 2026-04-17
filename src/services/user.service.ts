export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

export interface GetUsersParams {
  page: number;
  limit: number;
  search?: string;
  sort?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

// Seed mock data
const mockUsers: User[] = Array.from({ length: 50 }).map((_, index) => ({
  id: index + 1,
  email: `user${index + 1}@example.com`,
  first_name: `User${index + 1}`,
  last_name: `Smith${index % 5}`,
  avatar: `https://i.pravatar.cc/150?u=${index + 1}`,
}));

export const userService = {
  getUsers: async (params: GetUsersParams): Promise<PaginatedResponse<User>> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    let filteredData = [...mockUsers];

    // Server-side Search Simulation
    if (params.search) {
      const searchLower = params.search.toLowerCase();
      filteredData = filteredData.filter(
        (user) =>
          user.first_name.toLowerCase().includes(searchLower) ||
          user.last_name.toLowerCase().includes(searchLower) ||
          user.email.toLowerCase().includes(searchLower),
      );
    }

    // Server-side Sort Simulation
    if (params.sort) {
      filteredData.sort((a, b) => {
        const nameA = a.first_name.toLowerCase();
        const nameB = b.first_name.toLowerCase();
        if (params.sort === 'asc') {
          return nameA < nameB ? -1 : nameA > nameB ? 1 : 0;
        } else {
          return nameA > nameB ? -1 : nameA < nameB ? 1 : 0;
        }
      });
    }

    // Server-side Pagination Simulation
    const startIndex = (params.page - 1) * params.limit;
    const paginatedData = filteredData.slice(startIndex, startIndex + params.limit);

    return {
      data: paginatedData,
      total: filteredData.length,
      page: params.page,
      per_page: params.limit,
      total_pages: Math.ceil(filteredData.length / params.limit),
    };
  },
};
