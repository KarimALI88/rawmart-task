import React, { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  Input,
  Option,
  Select,
  Textarea,
} from "@material-tailwind/react";
import axios from "@/axios"

const UpdateTaskModel = ({ open, onClose, task, onSubmit, loading }) => {
  const [values, setValues] = useState({
    title: "",
    description: "",
    status: "pending",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!open) return;
    setValues({
      title: task?.title || "",
      description: task?.description || "",
      status: task?.status || "pending",
    });
    setErrors({});
  }, [open, task]);

  const validate = () => {
    const nextErrors = {};
    if (!values.title?.trim()) nextErrors.title = "Title is required";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault?.();
    if (!validate()) return;
    await onSubmit?.({
      title: values.title.trim(),
      description: values.description?.trim() || "",
      status: values.status,
    });
  };

  // in case we have API
  const handleSubmitApi = async (e) => {
      e?.preventDefault?.();
      if (!validate()) return;
      try {
        const response = await axios.put(`/update-task/${task.id}`, {
          title: values.title,
          description: values.description,
          status: values.status,
        })
        if(response.data.title){
          console.log("task updated successfully");
          toast.success("task updated successfully")
          onClose()
        }
      } catch (error) {
        console.error("error in update task", error)
        toast.error("there ise error in update task")
      }
    }
  

  const handleClose = () => {
    if (loading) return;
    onClose?.();
  };

  return (
    <Dialog open={open} handler={handleClose} size="sm">
      <DialogHeader>Edit Task</DialogHeader>
      <form onSubmit={handleSubmit}>
        <DialogBody className="space-y-4">
          <div className="space-y-1">
            <Input
              label="Title"
              value={values.title}
              onChange={(e) => setValues((p) => ({ ...p, title: e.target.value }))}
              error={Boolean(errors.title)}
              disabled={loading}
            />
            {errors.title ? (
              <p className="text-sm text-red-500">{errors.title}</p>
            ) : null}
          </div>

          <Textarea
            label="Description (optional)"
            value={values.description}
            onChange={(e) =>
              setValues((p) => ({ ...p, description: e.target.value }))
            }
            disabled={loading}
          />

          <Select
            label="Status"
            value={values.status}
            onChange={(val) => setValues((p) => ({ ...p, status: val }))}
            disabled={loading}
          >
            <Option value="pending">Pending</Option>
            <Option value="in_progress">In Progress</Option>
            <Option value="done">Done</Option>
          </Select>
        </DialogBody>

        <DialogFooter className="gap-2">
          <Button variant="text" onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" color="blue" disabled={loading || !task}>
            {loading ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </form>
    </Dialog>
  );
};

export default UpdateTaskModel;