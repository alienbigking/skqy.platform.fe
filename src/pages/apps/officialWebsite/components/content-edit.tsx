import type { ContentRecord } from '../types/website'
import ContentFormDialog, {
  type ContentDialogProps
} from './content-form-dialog'

const ContentEdit = ({
  record,
  ...props
}: ContentDialogProps & { record: ContentRecord }) => (
  <ContentFormDialog {...props} type={record.type} record={record} />
)

export default ContentEdit
