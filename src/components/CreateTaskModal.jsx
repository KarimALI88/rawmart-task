import React, { useEffect, useMemo, useState } from "react";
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
import { toast } from "react-toastify";

const CreateTaskModal = ({ open, onClose, onSubmit, loading }) => {
  const initialValues = useMemo(
    () => ({ title: "", description: "", status: "pending" }),
    []
  );
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!open) return;
    setValues(initialValues);
    setErrors({});
  }, [open, initialValues]);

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
      const response = await axios.post("/create-task", {
        title: values.title,
        description: values.description,
        status: values.status,
      })
      if(response.data.title){
        console.log("task added successfully");
        toast.success("task added successfully")
        onClose()
      }
    } catch (error) {
      console.error("error in add task", error)
      toast.error("there ise error in add task")
    }
  }

  const handleClose = () => {
    if (loading) return;
    onClose?.();
  };

  return (
    <Dialog open={open} handler={handleClose} size="sm">
      <DialogHeader>Add Task</DialogHeader>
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

          <div className="space-y-1">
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
          </div>
        </DialogBody>

        <DialogFooter className="gap-2">
          <Button variant="text" onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" color="blue" disabled={loading}>
            {loading ? "Adding..." : "Add"}
          </Button>
        </DialogFooter>
      </form>
    </Dialog>
  );
};

export default CreateTaskModal;