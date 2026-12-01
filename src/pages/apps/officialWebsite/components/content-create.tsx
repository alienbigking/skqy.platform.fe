import type { ContentType } from '../types/website'
import ContentFormDialog, {
  type ContentDialogProps
} from './content-form-dialog'

const ContentCreate = (props: ContentDialogProps & { type: ContentType }) => (
  <ContentFormDialog {...props} />
)

export default ContentCreate
