const BASE_URL = '/api/v1'
const INTAN_PROFILE_IMAGE = '/api/v1/storages/media/jkt48-member/Nur_Intan.jpg'
let lastProfileSnapshot = null

const unwrapApiData = async (response, errorMessage) => {
  if (!response.ok) {
    const error = new Error(errorMessage)
    error.status = response.status
    error.statusText = response.statusText
    throw error
  }

  const payload = await response.json()
  return payload?.data ?? payload
}

export const fetchMemberProfile = async (memberId = 182) => {
  const res = await fetch(`${BASE_URL}/members/${memberId}?lang=id`, { cache: 'no-store' })
  const data = await unwrapApiData(res, 'Failed to fetch member profile')

  const normalized = {
    ...data,
    image: INTAN_PROFILE_IMAGE,
    generation: '13',
    birthday: data?.birth_date || data?.birthdate || data?.birthday || data?.born || '',
    team: data?.team || data?.jkt48_member_type || data?.type || '-',
  }

  lastProfileSnapshot = normalized
  return normalized
}

export const getMemberProfileSnapshot = () => lastProfileSnapshot

export const fetchSchedules = async (month, year) => {
  const res = await fetch(`${BASE_URL}/schedules?lang=id&month=${month}&year=${year}`, { cache: 'no-store' })
  return unwrapApiData(res, `Failed to fetch schedules for ${month}/${year}`)
}

export const fetchTheaterShow = async (code) => {
  const res = await fetch(`${BASE_URL}/theater-shows/${code}?lang=id`, { cache: 'no-store' })
  return unwrapApiData(res, `Failed to fetch theater show: ${code}`)
}

export const fetchEvent = async (code) => {
  const res = await fetch(`${BASE_URL}/events/${code}?lang=id`, { cache: 'no-store' })
  return unwrapApiData(res, `Failed to fetch event: ${code}`)
}
