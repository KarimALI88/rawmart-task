import React, { useEffect, useMemo, useState } from "react";
import Swal from "sweetalert2";
import {
  Button,
  Card,
  CardBody,
  Chip,
  IconButton,
  Option,
  Select,
  Typography,
} from "@material-tailwind/react";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import CreateTaskModal from "@/components/CreateTaskModal";
import UpdateTaskModel from "@/components/UpdateTaskModel";
import axios from "@/axios"

const ViewTasks = () => {
  const initialTasks = useMemo(
    () => [
      {
        id: 1,
        title: "Design task card UI",
        description: "Show title, description, status, date, and actions.",
        status: "in_progress",
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 5),
      },
      {
        id: 2,
        title: "Add modal validation",
        description: "Title should be required with inline error message.",
        status: "pending",
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 24),
      },
      {
        id: 3,
        title: "Wire up delete confirmation",
        description: "Use SweetAlert2 confirm dialog before removing.",
        status: "done",
        created_at: new Date(Date.now() - 1000 * 60 * 15),
      },
    ],
    []
  );

  const [tasks, setTasks] = useState(initialTasks);
  const [filterStatus, setFilterStatus] = useState("all");

  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const [addLoading, setAddLoading] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const filteredTasks = useMemo(() => {
    if (filterStatus === "all") return tasks;
    return tasks.filter((t) => t.status === filterStatus);
  }, [tasks, filterStatus]);

  const nextId = useMemo(() => {
    return tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  }, [tasks]);

  const statusChip = (status) => {
    const map = {
      pending: { label: "Pending", color: "amber" },
      in_progress: { label: "In Progress", color: "blue" },
      done: { label: "Done", color: "green" },
    };
    const meta = map[status] || map.pending;
    return <Chip size="sm" value={meta.label} color={meta.color} />;
  };

  const formatDate = (date) => {
    try {
      const d = date instanceof Date ? date : new Date(date);
      return d.toLocaleString();
    } catch {
      return "-";
    }
  };

  const simulateApi = ({ action }) => {
    const delay = 500 + Math.floor(Math.random() * 500);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const shouldFail = action !== "delete" && Math.random() < 0.1;
        if (shouldFail) reject(new Error("Something went wrong. Please try again."));
        else resolve(true);
      }, delay);
    });
  };

  const handleAdd = async (payload) => {
    setAddLoading(true);
    try {
      await simulateApi({ action: "add" });
      const newTask = {
        id: nextId,
        title: payload.title,
        description: payload.description,
        status: payload.status,
        created_at: new Date(),
      };
      setTasks((prev) => [newTask, ...prev]);
      setAddOpen(false);
      await Swal.fire({
        icon: "success",
        title: "Task added",
        text: "Your task was added successfully.",
      });
    } catch (err) {
      await Swal.fire({
        icon: "error",
        title: "Add failed",
        text: err?.message || "Could not add task.",
      });
    } finally {
      setAddLoading(false);
    }
  };

  const openEdit = (task) => {
    setSelectedTask(task);
    setEditOpen(true);
  };

  const handleEdit = async (payload) => {
    if (!selectedTask) return;
    setEditLoading(true);
    try {
      await simulateApi({ action: "edit" });
      setTasks((prev) =>
        prev.map((t) =>
          t.id === selectedTask.id
            ? {
              ...t,
              title: payload.title,
              description: payload.description,
              status: payload.status,
            }
            : t
        )
      );
      setEditOpen(false);
      setSelectedTask(null);
      await Swal.fire({
        icon: "success",
        title: "Task updated",
        text: "Your changes were saved.",
      });
    } catch (err) {
      await Swal.fire({
        icon: "error",
        title: "Update failed",
        text: err?.message || "Could not update task.",
      });
    } finally {
      setEditLoading(false);
    }
  };

  const handleDelete = async (task) => {
    const result = await Swal.fire({
      icon: "warning",
      title: "Delete this task?",
      text: "This action cannot be undone.",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#d33",
    });

    if (!result.isConfirmed) return;

    setDeletingId(task.id);
    try {
      await simulateApi({ action: "delete" });
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
      await Swal.fire({
        icon: "success",
        title: "Deleted",
        text: "Task removed successfully.",
      });
    } catch (err) {
      await Swal.fire({
        icon: "error",
        title: "Delete failed",
        text: err?.message || "Could not delete task.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleDeleteApi = async (task) => {
    try {
      const response = await axios.delete(`/delete-task/${task.id}`)
      if(response.data.title){
        console.log("task deleted successfully");
        toast.success("task deleted successfully")
        onClose()
      }
    } catch (error) {
      console.error("error in delete task", error)
      toast.error("there ise error in delete task")
    }
  }

  const handleGetApi = async () => {
    try {
      const response = await axios.get(`/tasks`)
      if(response.data.title){
       setTasks(response.data)
      }
    } catch (error) {
      console.error("error in get task", error)
      toast.error("there ise error in get task")
    }
  }

  // useEffect(() => {
  //   handleGetApi()
  // }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Typography variant="h4" color="blue-gray">
              Tasks
            </Typography>
            <Typography variant="small" className="text-gray-600">
              Manage your tasks locally (mock data).
            </Typography>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="w-full sm:w-52">
              <Select
                label="Filter status"
                value={filterStatus}
                onChange={(val) => setFilterStatus(val)}
              >
                <Option value="all">All</Option>
                <Option value="pending">Pending</Option>
                <Option value="in_progress">In Progress</Option>
                <Option value="done">Done</Option>
              </Select>
            </div>
            <Button
              color="blue"
              className="flex items-center gap-2"
              onClick={() => setAddOpen(true)}
            >
              <FiPlus />
              Add Task
            </Button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4">
          {filteredTasks.length === 0 ? (
            <Card>
              <CardBody className="flex flex-col items-center justify-center gap-2 py-12 text-center">
                <Typography variant="h6" color="blue-gray">
                  No tasks found
                </Typography>
                <Typography variant="small" className="text-gray-600">
                  Add a new task to get started.
                </Typography>
                <Button
                  color="blue"
                  className="mt-2 flex items-center gap-2"
                  onClick={() => setAddOpen(true)}
                >
                  <FiPlus />
                  Add Task
                </Button>
              </CardBody>
            </Card>
          ) : (
            filteredTasks.map((task) => (
              <Card key={task.id} className="border border-gray-100">
                <CardBody className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <Typography
                        variant="h6"
                        color="blue-gray"
                        className="truncate"
                      >
                        {task.title}
                      </Typography>
                      <div className="shrink-0">{statusChip(task.status)}</div>
                    </div>
                    {task.description ? (
                      <Typography
                        variant="small"
                        className="mt-1 text-gray-700"
                      >
                        {task.description}
                      </Typography>
                    ) : null}
                    <Typography variant="small" className="mt-2 text-gray-500">
                      Created: {formatDate(task.created_at)}
                    </Typography>
                  </div>

                  <div className="flex items-center gap-2 sm:mt-0">
                    <IconButton
                      variant="text"
                      color="blue"
                      onClick={() => openEdit(task)}
                      disabled={Boolean(deletingId) || addLoading || editLoading}
                    >
                      <FiEdit2 className="h-5 w-5" />
                    </IconButton>
                    <IconButton
                      variant="text"
                      color="red"
                      onClick={() => handleDelete(task)}
                      disabled={deletingId === task.id || addLoading || editLoading}
                    >
                      <FiTrash2 className="h-5 w-5" />
                    </IconButton>
                  </div>
                </CardBody>
              </Card>
            ))
          )}
        </div>
      </div>

      <CreateTaskModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onSubmit={handleAdd}
        loading={addLoading}
      />

      <UpdateTaskModel
        open={editOpen}
        onClose={() => {
          if (editLoading) return;
          setEditOpen(false);
          setSelectedTask(null);
        }}
        task={selectedTask}
        onSubmit={handleEdit}
        loading={editLoading}
      />
    </div>
  );
};

export default ViewTasks;