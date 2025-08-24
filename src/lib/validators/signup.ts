import * as z from 'zod'

const BranchEnum = z.enum([
  'Architecture_Planning_and_Design',
  'Biochemical_Engineering',
  'Biomedical_Engineering',
  'Ceramic_Engineering',
  'Chemical_Engineering',
  'Civil_Engineering',
  'Electrical_Engineering',
  'Computer_Science_and_Engineering',
  'Electronics_Engineering',
  'Engineering_Physics',
  'Materials_Science_and_Technology',
  'Mathematics_and_Computing',
  'Mechanical_Engineering',
  'Metallurgical_Engineering',
  'Mining_Engineering',
  'Pharmaceutical_Engineering',
])

const HostelEnum = z.enum([
  'C_V_Raman',
  'Morvi',
  'Dhanrajgiri',
  'Dhanrajgiri_2',
  'Visvesvaraya',
  'Rajputana',
  'S_N_Bose',
  'Limbdi',
  'Vishwakarma',
  'Vivekanand',
  'Aryabhatta',
  'Ramanujan',
  'Gandhi_Smriti_Chhatravas',
  'IIT_BHU_Girls_Hostel',
  'Saluja',
  'S_C_Dey',
])

const YearEnum = z.enum([
  'Year_1st',
  'Year_2nd',
  'Year_3rd',
  'Year_4th',
  'Year_5th',
])

const GenderEnum = z.enum(['Male', 'Female'])

export const SignUpValidator = z.object({
  phone: z.string().refine(
    (v) => {
      let n = Number(v)
      return !isNaN(n) && v?.length == 10 && n > 0
    },
    { message: 'Enter a valid 10-digit Phone Number' }
  ),
  hostel: z
    .string()
    .min(1, { message: 'Hostel is required.' })
    .refine((value) => HostelEnum.options.includes(value as any), {
      message: 'Invalid Hostel. Please select a valid Hostel.',
    }),
  roomNumber: z
    .string()
    .transform(Number)
    .refine((value) => value >= 1 && value <= 999, {
      message: 'Room Number must valid',
    }),
  gender: z
    .string()
    .min(1, { message: 'Gender is required' })
    .refine((value) => GenderEnum.options.includes(value as any), {
      message: 'Invalid Gender. Please select a valid Gender.',
    }),
  branch: z
    .string()
    .min(1, { message: 'Branch is required' })
    .refine((value) => BranchEnum.options.includes(value as any), {
      message: 'Invalid Branch. Please select a valid Branch.',
    }),
  year: z
    .string()
    .min(1, { message: 'Yaer is required' })
    .refine((value) => YearEnum.options.includes(value as any), {
      message: 'Invalid Year. Please select a valid Year.',
    }),
})

export type SignupFormData = z.infer<typeof SignUpValidator>
