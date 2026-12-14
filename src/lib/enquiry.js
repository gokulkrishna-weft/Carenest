import { createContext, useContext } from 'react'

/* Lets any button open the enquiry panel: open({ service, offer }) */
export const EnquiryContext = createContext({ open: () => {} })
export const useEnquiry = () => useContext(EnquiryContext)
