/* eslint-disable @typescript-eslint/no-explicit-any */
import { axiosInstance } from "@/plugins/axios";
import { defineStore } from "pinia";

interface Layanan {
  id: number
  nama: string
}

export const useLayananStore = defineStore('layanan', {
  state: () => ({
    layanan: [] as Layanan[],
    loading: false,
    error: null as string | null,
  }),
  actions : {
    async fetchLayanan(){
      this.loading = true
      this.error = null
      try {
        const response = await axiosInstance.get('/layanans')
        this.layanan = response.data.data
      } catch (err:any) {
        this.error = err.message
      }
    }
  }
})
