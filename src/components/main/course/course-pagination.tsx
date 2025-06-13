"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";
import Link from "next/link";

interface CoursePaginationProps {
  currentPage: number;
  totalPages: number;
}

export function CoursePagination({
  currentPage,
  totalPages,
}: CoursePaginationProps) {
  const pagesToShow = 3;
  const pageLinks = [];

  const startPage = Math.max(1, currentPage - 1);
  const endPage = Math.min(totalPages, startPage + pagesToShow - 1);

  for (let page = startPage; page <= endPage; page++) {
    pageLinks.push(
      <PaginationItem key={page}>
        <PaginationLink isActive={page === currentPage}>
          <Link href={`?page=${page}`}>{page}</Link>
        </PaginationLink>
      </PaginationItem>,
    );
  }

  return (
    <Pagination>
      <PaginationContent>
        {pageLinks}
        {endPage < totalPages && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
}
