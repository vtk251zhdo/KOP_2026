import { Input } from '../atoms/Input';
import { Select } from '../atoms/Select';

export const FormField = (props) =>
  props.options ? <Select {...props} /> : <Input {...props} />;
