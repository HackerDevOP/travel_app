import { required, schema } from "@angular/forms/signals"

export interface IFaqRes {
  Status: boolean
  Message: string
  Result: Result[]
}

export interface Result {
  Id: number
  DestinationId: number
  Question: string
  Answer: string
  SortOrder: number
  Destination: Destination
}

export interface Destination {
  Id: number
  Name: string
  Slug: string
  HeroTitle: string
  HeroSubtitle: string
  HeroMediaUrl: string
  HeroMediaType: string
  ShowFilters: boolean
  ShowReviews: boolean
  ShowFaqs: boolean
  ShowEnquiryForm: boolean
  IsPublished: boolean
  CreatedAt: string
  UpdatedAt: string
  Enquiries: any[]
  Faqs: any[]
  Reviews: any[]
  TourPackages: any[]
}


export interface IFaqReq {
  Id: number
  DestinationId: number
  Question: string
  Answer: string
  SortOrder: number
}


export const initFaq: IFaqReq={
  Id: 0,
  DestinationId: 0,
  Question: '',
  Answer: '',
  SortOrder: 0
}

export const SchemaFaq = schema<IFaqReq>((root)=>{
  required(root.DestinationId,{message:'required'}),
  required(root.Question,{message:'required'}),
  required(root.Answer,{message:'required'})
})
