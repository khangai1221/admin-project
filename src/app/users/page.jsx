"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TypographyH3 } from "@/components/typography/h3";
import { UsersTable } from "./table";
import { CreateDialog } from "./user-create-dialog";
import { EditDialog } from "./user-edit-dialog";
import { useEffect, useState } from "react";
import { DeleteDialog } from "./user-delete-dialog";

const UsersPage = () => {
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [data, setData] = useState([]);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(10);
  const [deletingUser, setDeletingUser] = useState(null);

  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error("Failed to fetch users:", err));
  }, []);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 10);
  };

  return (
    <div>
      <Card>
        <CardHeader>
          <div className="flex justify-between">
            <TypographyH3>Хэрэглэгчид</TypographyH3>
            <Button variant="outline" onClick={() => setCreateModalOpen(true)}>
              Шинээр нэмэх
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <UsersTable
            data={data}
            visibleCount={visibleCount}
            onEdit={(user) => {
              setEditingUser(user);
              setEditModalOpen(true);
            }}
            onDelete={(user) => {
              setDeletingUser(user);
              setDeleteModalOpen(true);
            }}
          />
          <div className="flex justify-center p-8">
            <Button
              variant="outline"
              onClick={handleLoadMore}
              disabled={visibleCount >= data.length}
            >
              {visibleCount >= data.length ? "No more users" : "Load more..."}
            </Button>
          </div>
        </CardContent>
      </Card>
      <CreateDialog
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onUserCreated={(newUser) => setData((prev) => [newUser, ...prev])}
      />
      {editingUser && (
        <EditDialog
          open={editModalOpen}
          user={editingUser}
          onClose={() => setEditModalOpen(false)}
          onUserUpdated={(updatedUser) =>
            setData((prev) =>
              prev.map((user) =>
                user.id === updatedUser.id ? updatedUser : user
              )
            )
          }
        />
      )}
      {deletingUser && (
        <DeleteDialog
          open={deleteModalOpen}
          user={deletingUser}
          onClose={() => setDeleteModalOpen(false)}
          onUserDeleted={(id) =>
            setData((prev) => prev.filter((user) => user.id !== id))
          }
        />
      )}
    </div>
  );
};

export default UsersPage;
