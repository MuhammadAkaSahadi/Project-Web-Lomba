import { FieldValues, Path, UseFormReturn } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// File ini berfungsi untuk membuat komponen input form yang dinamis dan reusable,
// bisa digunakan untuk berbagai tipe input (text, number, textarea, dll).

export default function FormInput<T extends FieldValues>({
  form,          // objek form dari react-hook-form (berisi state, validasi, dll)
  name,          // nama field (key dari data form)
  label,         // label teks untuk input
  placeholder,   // teks placeholder opsional
  type = "text", // default tipe input adalah text
}: {
  form: UseFormReturn<T>; // tipe dari form yang dihasilkan react-hook-form
  name: Path<T>;          // nama field mengikuti struktur form (misal: "email" atau "user.name")
  label: string;          // label wajib berupa string
  placeholder?: string;   // opsional
  type?: string;          // opsional, bisa "text", "number", "textarea", dll
}) {
  return (
    <FormField
      control={form.control}
      name={name}
      render={(
        // render function: berisi properti dari field (misal onChange, onBlur, value, ref)
        { field: { ...rest } } // destructuring ...rest untuk meneruskan semua properti field ke <Input/>
      ) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            {type === "textarea" ? (
              <Textarea
                {...rest} // menyebarkan semua properti react-hook-form (value, onChange, dll)
                placeholder={placeholder}
                className="resize-none" // menonaktifkan fitur resize textarea
              />
            ) : (
              // Jika bukan textarea (default input biasa)
              <Input
                {...rest} // onChange, onBlur, value, ref
                type={type} // jenis input (text, number, password, dll)
                placeholder={placeholder}
              />
            )}
          </FormControl>

          {/* Pesan error jika validasi react-hook-form gagal */}
          <FormMessage className="text-xs" />
        </FormItem>
      )}
    />
  );
}
