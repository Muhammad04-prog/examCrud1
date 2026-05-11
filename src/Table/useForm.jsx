import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStore } from "@/config/config";

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  url: Yup.string().email("Invalid email").required("Email is required"),
  card_type: Yup.string().required("Card type is required"),
  card_number: Yup.string().required("Card number is required"),
  assigned_to_name: Yup.string().required("Assigned to is required"),
});

export default function TransactionDialog({ initialData, trigger }) {
  const { addUser, updateUser } = useStore();
  const [open, setOpen] = React.useState(false);
  const isEdit = !!initialData;

  const formik = useFormik({
    initialValues: {
      name: initialData?.name || "",
      url: initialData?.url || "",
      card_type: initialData?.card_type || "Visa",
      card_number: initialData?.card_number || "",
      assigned_to_name: initialData?.assigned_to?.name || "",
      status: initialData?.status || "Pending",
      end_date: initialData?.end_date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      total_used: initialData?.total_used || 0,
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      const transactionData = {
        name: values.name,
        url: values.url,
        card_type: values.card_type,
        card_number: values.card_number,
        assigned_to: {
          name: values.assigned_to_name,
        },
        last_transaction: initialData?.last_transaction || {
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          amount: 0,
        },
        status: values.status,
        end_date: values.end_date,
        total_used: Number(values.total_used),
      };

      if (isEdit) {
        updateUser(initialData.id, transactionData);
      } else {
        addUser(transactionData);
      }
      
      formik.resetForm();
      setOpen(false);
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || <Button variant="outline" className="bg-white border-slate-200 text-slate-600 gap-2">Add +</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Transaction" : "Add Transaction"}</DialogTitle>
          <DialogDescription>
            {isEdit ? "Update the details of this transaction." : "Fill in the details to add a new transaction."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={formik.handleSubmit} className="space-y-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Company Name</Label>
            <Input
              id="name"
              name="name"
              placeholder="e.g. Figma"
              onChange={formik.handleChange}
              value={formik.values.name}
              className={formik.errors.name ? "border-red-500" : ""}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="url">Email/URL</Label>
            <Input
              id="url"
              name="url"
              type="email"
              placeholder="e.g. figma@gmail.com"
              onChange={formik.handleChange}
              value={formik.values.url}
              className={formik.errors.url ? "border-red-500" : ""}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="card_type">Card Type</Label>
              <Input
                id="card_type"
                name="card_type"
                placeholder="Visa/Mastercard"
                onChange={formik.handleChange}
                value={formik.values.card_type}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="card_number">Card Number</Label>
              <Input
                id="card_number"
                name="card_number"
                placeholder="**** 1234"
                onChange={formik.handleChange}
                value={formik.values.card_number}
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="assigned_to_name">Assigned To</Label>
            <Input
              id="assigned_to_name"
              name="assigned_to_name"
              placeholder="e.g. John Doe"
              onChange={formik.handleChange}
              value={formik.values.assigned_to_name}
            />
          </div>
          <DialogFooter>
            <Button type="submit" className="w-full">
              {isEdit ? "Update Transaction" : "Save Transaction"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}


