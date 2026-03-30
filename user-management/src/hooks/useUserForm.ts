import { useCallback, useState } from "react";
import { UserFormErrors, UserFormValues } from "../../src/types/user";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY_FORM: UserFormValues = {
  first_name: "",
  last_name: "",
  email: "",
};

const validate = (values: UserFormValues): UserFormErrors => {
  const errors: UserFormErrors = {};

  if (!values.first_name.trim()) {
    errors.first_name = "First name is required.";
  }
  if (!values.last_name.trim()) {
    errors.last_name = "Last name is required.";
  }
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  return errors;
};

interface UseUserFormReturn {
  values: UserFormValues;
  errors: UserFormErrors;
  handleChange: (field: keyof UserFormValues, value: string) => void;
  handleSubmit: (onSuccess: (values: UserFormValues) => void) => void;
  resetForm: (initial?: Partial<UserFormValues>) => void;
}

const useUserForm = (initial?: Partial<UserFormValues>): UseUserFormReturn => {
  const [values, setValues] = useState<UserFormValues>({
    ...EMPTY_FORM,
    ...initial,
  });
  const [errors, setErrors] = useState<UserFormErrors>({});

  const handleChange = useCallback(
    (field: keyof UserFormValues, value: string) => {
      setValues((prev) => ({ ...prev, [field]: value })); //updates values
      setErrors((prev) => ({ ...prev, [field]: undefined })); //clears the error 
    },
    []
  );

  const handleSubmit = useCallback(
    (onSuccess: (values: UserFormValues) => void) => {
      const validationErrors = validate(values);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
      onSuccess(values);
    },
    [values]
  );

  const resetForm = useCallback((newInitial?: Partial<UserFormValues>) => {
    setValues({ ...EMPTY_FORM, ...newInitial });
    setErrors({});
  }, []);

  return { values, errors, handleChange, handleSubmit, resetForm };
};

export default useUserForm;