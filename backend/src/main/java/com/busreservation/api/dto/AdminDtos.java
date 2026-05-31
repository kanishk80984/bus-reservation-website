package com.busreservation.api.dto;

import java.util.Map;

public class AdminDtos {
    public record DashboardStats(long totalUsers, long totalBuses, long totalBookings, double revenue, Map<String, Double> monthlyRevenue) {}
}
