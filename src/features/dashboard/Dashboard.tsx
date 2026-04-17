import { LogOut } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { type Column, DataTable } from '@/components/shared/DataTable';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useDebounce } from '@/hooks/useDebounce';
import { authService } from '@/services/auth.service';
import { type User, userService } from '@/services/user.service';

export function Dashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState<User[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const [page, setPage] = useState(1);
  const [perPage] = useState(10);
  const [searchParam, setSearchParam] = useState('');
  const debouncedSearch = useDebounce(searchParam, 500);
  const [sortParam, setSortParam] = useState<'asc' | 'desc' | undefined>();

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await userService.getUsers({
        page,
        limit: perPage,
        search: debouncedSearch,
        sort: sortParam,
      });
      setData(response.data);
      setTotalItems(response.total);
    } catch (err: any) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }, [page, perPage, debouncedSearch, sortParam]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Reset page to 1 when search or sort changes
  useEffect(() => {
    setPage(1);
  }, []);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const columns: Column<User>[] = [
    {
      header: 'ID',
      accessor: 'id',
      sortable: false,
    },
    {
      header: 'Avatar',
      accessor: 'avatar',
      sortable: false,
      cell: (row) => (
        <img
          src={row.avatar}
          alt={`${row.first_name}'s avatar`}
          className="h-10 w-10 rounded-full"
        />
      ),
    },
    {
      header: 'First Name',
      accessor: 'first_name',
      sortable: true,
    },
    {
      header: 'Last Name',
      accessor: 'last_name',
      sortable: false,
    },
    {
      header: 'Email',
      accessor: 'email',
      sortable: false,
    },
  ];

  return (
    <div className="container mx-auto p-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Manage your users here.</p>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Users Directory</CardTitle>
          <CardDescription>
            A list of all users fetched remotely with server-side processing capabilities.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable<User>
            columns={columns}
            data={data}
            totalItems={totalItems}
            page={page}
            perPage={perPage}
            isLoading={isLoading}
            error={error}
            sortParam={sortParam}
            searchParam={searchParam}
            onPageChange={setPage}
            onSortChange={setSortParam}
            onSearchChange={setSearchParam}
          />
        </CardContent>
      </Card>
    </div>
  );
}
