"use client";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table";

type Props<TData> = {
  columns: ColumnDef<TData, any>[];
  data: TData[];
  loading?: boolean;
};

export function DataTable<TData>({
  columns,
  data,
  loading,
}: Props<TData>) {
  const table = useReactTable({
    data,
    columns,

    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="rounded-xl border bg-white">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map(
            (headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(
                  (header) => (
                    <TableHead key={header.id}>
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </TableHead>
                  )
                )}
              </TableRow>
            )
          )}
        </TableHeader>

        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell
                colSpan={columns.length}
              >
                Loading...
              </TableCell>
            </TableRow>
          ) : (
            table.getRowModel().rows.map(
              (row) => (
                <TableRow key={row.id}>
                  {row
                    .getVisibleCells()
                    .map((cell) => (
                      <TableCell
                        key={cell.id}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                </TableRow>
              )
            )
          )}
        </TableBody>
      </Table>
    </div>
  );
}