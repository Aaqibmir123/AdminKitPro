import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { readAdminToken } from "@/utils/adminSession";

export type ApprovalStatus = "pending" | "under_review" | "approved" | "rejected";

export type RiderRecord = {
  id: string;
  name: string;
  fullName?: string;
  phone: string;
  email?: string;
  city: string;
  vehicleType: "Bike" | "Car" | "Sumo";
  vehicleNumber: string;
  status: ApprovalStatus;
  submittedAt: string;
  aadhaarNumber?: string;
  licenseNumber?: string;
  panNumber?: string;
  docs: Record<
    string,
    {
      label: string;
      status: "missing" | "uploaded" | "verified";
      fileName?: string;
      filePath?: string;
      mimeType?: string;
      uploadedAt?: string;
      required?: boolean;
    }
  >;
  documents?: Array<{
    id: string;
    label: string;
    docType: string;
    status: "missing" | "uploaded" | "verified";
    fileName?: string;
    filePath?: string;
    mimeType?: string;
    size?: number;
    uploadedAt?: string;
    required?: boolean;
  }>;
  note?: string;
  rating: number;
  tripsToday: number;
  availability?: string;
};

export type RideRecord = {
  id: string;
  rider: string;
  passenger: string;
  route: string;
  amount: number;
  status: "active" | "completed" | "cancelled";
  time: string;
  vehicleType: "Bike" | "Car" | "Sumo";
  commission?: number;
  userPenalty?: number;
};

export type UserRecord = {
  id: string;
  name: string;
  phone: string;
  ridesTaken: number;
  savedPlacesCount?: number;
  repeatTrips?: number;
  totalSpend?: number;
  status?: "active" | "flagged";
};

type OverviewResponse = {
  stats: {
    totalUsers: number;
    activeRides: number;
    completedTrips: number;
    revenueToday: number;
  };
  counts: {
    pending: number;
    review: number;
    approved: number;
    rejected: number;
  };
  alerts: Array<{ id: string; title: string; subtitle: string }>;
  topRiders: RiderRecord[];
  repeatedUsers: Array<UserRecord & { repeatRate: number }>;
  commissionToday: number;
};

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";

export const adminApi = createApi({
  reducerPath: "adminApi",
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers) => {
      const token = readAdminToken();
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
        headers.set("x-admin-token", token);
      } else if (typeof window !== "undefined") {
        console.warn("[admin-api] missing admin token for request");
      }
      return headers;
    },
  }),
  tagTypes: ["Dashboard", "Riders", "Rides", "Users"],
  endpoints: (builder) => ({
    adminLogin: builder.mutation<
      { token: string; user: { id: string; name: string; phone: string; role: string } },
      { phone: string; password: string }
    >({
      query: (body) => ({
        url: "/api/admin/auth/login",
        method: "POST",
        body,
      }),
    }),
    getOverview: builder.query<OverviewResponse, void>({
      query: () => "/api/admin/overview",
      providesTags: ["Dashboard", "Riders"],
    }),
    getRiders: builder.query<RiderRecord[], ApprovalStatus | "all" | void>({
      query: (status) => ({
        url: "/api/admin/riders",
        params: status && status !== "all" ? { status } : undefined,
      }),
      providesTags: ["Riders", "Dashboard"],
    }),
    getRiderById: builder.query<RiderRecord, string>({
      query: (id) => `/api/admin/riders/${id}`,
      providesTags: ["Riders"],
    }),
    updateRiderStatus: builder.mutation<RiderRecord, { id: string; status: ApprovalStatus }>({
      query: ({ id, status }) => ({
        url: `/api/admin/riders/${id}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Riders", "Dashboard"],
    }),
    getRides: builder.query<RideRecord[], void>({
      query: () => "/api/admin/rides",
      providesTags: ["Rides"],
    }),
    getUsers: builder.query<UserRecord[], void>({
      query: () => "/api/admin/users",
      providesTags: ["Users"],
    }),
  }),
});

export const {
  useAdminLoginMutation,
  useGetOverviewQuery,
  useGetRidersQuery,
  useGetRiderByIdQuery,
  useUpdateRiderStatusMutation,
  useGetRidesQuery,
  useGetUsersQuery,
} = adminApi;
