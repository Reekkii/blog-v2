import { idToUuid } from 'notion-utils'
import getRecordValue from './getRecordValue'
export default function getAllPageIds (collectionQuery, viewId) {
  const views = Object.values(collectionQuery)[0]
  let pageIds = []
  if (viewId) {
    const vId = idToUuid(viewId)
    const view = getRecordValue(views[vId])
    pageIds = view?.blockIds
    if (!pageIds) {
      pageIds = view?.collection_group_results?.blockIds
    }
  } else {
    const pageSet = new Set()
    Object.values(views).forEach(view => {
      const viewValue = getRecordValue(view)
      viewValue?.blockIds?.forEach(id => pageSet.add(id))
      viewValue?.collection_group_results?.blockIds?.forEach(id => pageSet.add(id))
    })
    pageIds = [...pageSet]
  }
  return pageIds
}
