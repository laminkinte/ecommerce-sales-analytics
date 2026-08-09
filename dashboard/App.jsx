import React, { useState, useMemo } from "react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, PieChart, Pie, Cell, ScatterChart, Scatter, ZAxis, Legend,
  LineChart, Line,
} from "recharts";
import {
  TrendingUp, Users, Package, Truck, MapPin, Store, LayoutGrid, Info,
  ArrowRight, ShoppingCart, Eye, PhoneCall, CheckCircle2, RotateCcw,
} from "lucide-react";

/* ============================================================================
   DATA — pre-aggregated by generator/compute_analytics.py
   ============================================================================ */
const DATA = {"meta": {"generated_at": "2026-07-31", "total_customers": 9000, "total_vendors": 85, "total_orders": 7955, "total_revenue": 101632533.0}, "funnel": {"stages": [{"stage": "Product Viewed", "count": 32075}, {"stage": "Added to Cart", "count": 12830}, {"stage": "Order Placed", "count": 7955}, {"stage": "COD Confirmed", "count": 5592}, {"stage": "Shipped", "count": 5377}, {"stage": "Delivered", "count": 5004}], "returned": 260, "cod_confirm_rate": 0.703, "delivery_success_rate": 0.8948, "return_rate": 0.052}, "monthly_trend": [{"month": "2026-01", "revenue": 4162792.0, "orders": 206, "aov": 20208.0}, {"month": "2026-02", "revenue": 6778755.0, "orders": 357, "aov": 18988.0}, {"month": "2026-03", "revenue": 12026418.0, "orders": 586, "aov": 20523.0}, {"month": "2026-04", "revenue": 13543234.0, "orders": 668, "aov": 20274.0}, {"month": "2026-05", "revenue": 16855651.0, "orders": 821, "aov": 20531.0}, {"month": "2026-06", "revenue": 19344798.0, "orders": 945, "aov": 20471.0}, {"month": "2026-07", "revenue": 28920884.0, "orders": 1421, "aov": 20352.0}], "cohorts": [{"cohort": "2026-01", "size": 1087, "retention": [0.2374, 0.241, 0.1481, 0.08, 0.0396, 0.0285]}, {"cohort": "2026-02", "size": 1211, "retention": [0.1932, 0.2436, 0.1371, 0.0677, 0.0372, 0.0372]}, {"cohort": "2026-03", "size": 1471, "retention": [0.2271, 0.2332, 0.1523, 0.0693, 0.0782, 0.0]}, {"cohort": "2026-04", "size": 1556, "retention": [0.2288, 0.2596, 0.1375, 0.1465, 0.0, 0.0]}, {"cohort": "2026-05", "size": 1738, "retention": [0.2353, 0.2578, 0.275, 0.0, 0.0, 0.0]}, {"cohort": "2026-06", "size": 1937, "retention": [0.2225, 0.4641, 0.0, 0.0, 0.0, 0.0]}], "rfm": {"segments": [{"segment": "At Risk", "customers": 821, "avg_monetary": 29787.9, "avg_frequency": 1.5, "avg_recency": 127.5}, {"segment": "Champions", "customers": 692, "avg_monetary": 41580.8, "avg_frequency": 2.0, "avg_recency": 11.5}, {"segment": "Lost", "customers": 348, "avg_monetary": 8660.4, "avg_frequency": 1.0, "avg_recency": 128.1}, {"segment": "Loyal Customers", "customers": 709, "avg_monetary": 27467.2, "avg_frequency": 1.3, "avg_recency": 43.5}, {"segment": "New Customers", "customers": 528, "avg_monetary": 18926.7, "avg_frequency": 1.0, "avg_recency": 14.8}, {"segment": "Potential Loyalist", "customers": 605, "avg_monetary": 26316.5, "avg_frequency": 1.0, "avg_recency": 93.8}], "scatter": [{"customer_id": "CUS07123", "recency_days": 107, "frequency": 1, "monetary": 21187.93, "segment": "At Risk"}, {"customer_id": "CUS02262", "recency_days": 74, "frequency": 1, "monetary": 26717.99, "segment": "Potential Loyalist"}, {"customer_id": "CUS05546", "recency_days": 168, "frequency": 1, "monetary": 27835.5, "segment": "At Risk"}, {"customer_id": "CUS05553", "recency_days": 53, "frequency": 1, "monetary": 37752.76, "segment": "Loyal Customers"}, {"customer_id": "CUS00892", "recency_days": 114, "frequency": 1, "monetary": 7124.67, "segment": "Lost"}, {"customer_id": "CUS01493", "recency_days": 0, "frequency": 1, "monetary": 40094.7, "segment": "New Customers"}, {"customer_id": "CUS08144", "recency_days": 106, "frequency": 1, "monetary": 7363.43, "segment": "At Risk"}, {"customer_id": "CUS05501", "recency_days": 0, "frequency": 1, "monetary": 9652.79, "segment": "Loyal Customers"}, {"customer_id": "CUS02379", "recency_days": 56, "frequency": 1, "monetary": 26638.44, "segment": "Potential Loyalist"}, {"customer_id": "CUS01381", "recency_days": 113, "frequency": 1, "monetary": 13106.74, "segment": "Lost"}, {"customer_id": "CUS06656", "recency_days": 20, "frequency": 1, "monetary": 13801.15, "segment": "Loyal Customers"}, {"customer_id": "CUS02926", "recency_days": 46, "frequency": 1, "monetary": 14527.08, "segment": "Potential Loyalist"}, {"customer_id": "CUS05197", "recency_days": 13, "frequency": 1, "monetary": 10131.78, "segment": "Loyal Customers"}, {"customer_id": "CUS04526", "recency_days": 2, "frequency": 1, "monetary": 6137.76, "segment": "New Customers"}, {"customer_id": "CUS03771", "recency_days": 45, "frequency": 1, "monetary": 32194.26, "segment": "Potential Loyalist"}, {"customer_id": "CUS01451", "recency_days": 2, "frequency": 1, "monetary": 5795.66, "segment": "New Customers"}, {"customer_id": "CUS08126", "recency_days": 163, "frequency": 1, "monetary": 20873.95, "segment": "At Risk"}, {"customer_id": "CUS04206", "recency_days": 21, "frequency": 1, "monetary": 12549.59, "segment": "New Customers"}, {"customer_id": "CUS02885", "recency_days": 80, "frequency": 1, "monetary": 20940.87, "segment": "Potential Loyalist"}, {"customer_id": "CUS01175", "recency_days": 142, "frequency": 2, "monetary": 36585.09, "segment": "At Risk"}, {"customer_id": "CUS06849", "recency_days": 18, "frequency": 1, "monetary": 7166.07, "segment": "Loyal Customers"}, {"customer_id": "CUS08787", "recency_days": 176, "frequency": 2, "monetary": 17834.05, "segment": "At Risk"}, {"customer_id": "CUS08009", "recency_days": 134, "frequency": 1, "monetary": 31400.13, "segment": "At Risk"}, {"customer_id": "CUS03413", "recency_days": 15, "frequency": 1, "monetary": 5887.79, "segment": "New Customers"}, {"customer_id": "CUS01395", "recency_days": 46, "frequency": 2, "monetary": 21412.93, "segment": "Loyal Customers"}, {"customer_id": "CUS03001", "recency_days": 98, "frequency": 2, "monetary": 72538.09, "segment": "At Risk"}, {"customer_id": "CUS00246", "recency_days": 183, "frequency": 1, "monetary": 12647.47, "segment": "Lost"}, {"customer_id": "CUS05891", "recency_days": 186, "frequency": 1, "monetary": 19448.04, "segment": "At Risk"}, {"customer_id": "CUS07117", "recency_days": 0, "frequency": 2, "monetary": 19141.91, "segment": "Champions"}, {"customer_id": "CUS03081", "recency_days": 88, "frequency": 1, "monetary": 3283.57, "segment": "Lost"}, {"customer_id": "CUS06878", "recency_days": 188, "frequency": 1, "monetary": 7637.98, "segment": "At Risk"}, {"customer_id": "CUS08870", "recency_days": 41, "frequency": 1, "monetary": 10811.06, "segment": "Champions"}, {"customer_id": "CUS02768", "recency_days": 0, "frequency": 1, "monetary": 95295.4, "segment": "New Customers"}, {"customer_id": "CUS02876", "recency_days": 0, "frequency": 1, "monetary": 8236.83, "segment": "New Customers"}, {"customer_id": "CUS02043", "recency_days": 18, "frequency": 1, "monetary": 11707.95, "segment": "New Customers"}, {"customer_id": "CUS06167", "recency_days": 169, "frequency": 2, "monetary": 77735.29999999999, "segment": "At Risk"}, {"customer_id": "CUS02647", "recency_days": 105, "frequency": 1, "monetary": 11770.82, "segment": "Lost"}, {"customer_id": "CUS00257", "recency_days": 24, "frequency": 1, "monetary": 15215.0, "segment": "New Customers"}, {"customer_id": "CUS01223", "recency_days": 131, "frequency": 1, "monetary": 17012.84, "segment": "Potential Loyalist"}, {"customer_id": "CUS03379", "recency_days": 55, "frequency": 1, "monetary": 17188.26, "segment": "Potential Loyalist"}, {"customer_id": "CUS05642", "recency_days": 175, "frequency": 1, "monetary": 9171.25, "segment": "At Risk"}, {"customer_id": "CUS07776", "recency_days": 32, "frequency": 1, "monetary": 2919.11, "segment": "Champions"}, {"customer_id": "CUS07204", "recency_days": 43, "frequency": 1, "monetary": 16516.39, "segment": "Loyal Customers"}, {"customer_id": "CUS06980", "recency_days": 99, "frequency": 1, "monetary": 3114.86, "segment": "At Risk"}, {"customer_id": "CUS01807", "recency_days": 0, "frequency": 3, "monetary": 65339.79, "segment": "Champions"}, {"customer_id": "CUS04074", "recency_days": 113, "frequency": 1, "monetary": 24822.46, "segment": "Potential Loyalist"}, {"customer_id": "CUS03367", "recency_days": 146, "frequency": 1, "monetary": 10200.82, "segment": "Lost"}, {"customer_id": "CUS06556", "recency_days": 93, "frequency": 1, "monetary": 16019.26, "segment": "At Risk"}, {"customer_id": "CUS06674", "recency_days": 165, "frequency": 1, "monetary": 19862.59, "segment": "At Risk"}, {"customer_id": "CUS00044", "recency_days": 149, "frequency": 2, "monetary": 64444.79, "segment": "At Risk"}, {"customer_id": "CUS03153", "recency_days": 85, "frequency": 1, "monetary": 10338.04, "segment": "Lost"}, {"customer_id": "CUS00827", "recency_days": 0, "frequency": 3, "monetary": 55741.729999999996, "segment": "Champions"}, {"customer_id": "CUS05305", "recency_days": 38, "frequency": 1, "monetary": 12290.49, "segment": "Loyal Customers"}, {"customer_id": "CUS06898", "recency_days": 67, "frequency": 2, "monetary": 94654.82, "segment": "Loyal Customers"}, {"customer_id": "CUS07010", "recency_days": 86, "frequency": 1, "monetary": 10007.35, "segment": "At Risk"}, {"customer_id": "CUS08419", "recency_days": 87, "frequency": 1, "monetary": 10582.37, "segment": "At Risk"}, {"customer_id": "CUS01279", "recency_days": 55, "frequency": 1, "monetary": 31618.92, "segment": "Potential Loyalist"}, {"customer_id": "CUS07463", "recency_days": 41, "frequency": 1, "monetary": 50327.86, "segment": "Loyal Customers"}, {"customer_id": "CUS01930", "recency_days": 80, "frequency": 1, "monetary": 14385.26, "segment": "Lost"}, {"customer_id": "CUS08606", "recency_days": 83, "frequency": 3, "monetary": 73403.90999999999, "segment": "At Risk"}, {"customer_id": "CUS04661", "recency_days": 180, "frequency": 2, "monetary": 35933.509999999995, "segment": "At Risk"}, {"customer_id": "CUS00231", "recency_days": 0, "frequency": 3, "monetary": 35991.9, "segment": "Champions"}, {"customer_id": "CUS06229", "recency_days": 15, "frequency": 1, "monetary": 15988.57, "segment": "Loyal Customers"}, {"customer_id": "CUS01948", "recency_days": 49, "frequency": 1, "monetary": 52643.54, "segment": "Potential Loyalist"}, {"customer_id": "CUS02105", "recency_days": 89, "frequency": 1, "monetary": 13724.57, "segment": "Lost"}, {"customer_id": "CUS00240", "recency_days": 25, "frequency": 1, "monetary": 24736.26, "segment": "New Customers"}, {"customer_id": "CUS00806", "recency_days": 0, "frequency": 2, "monetary": 43391.979999999996, "segment": "Champions"}, {"customer_id": "CUS08532", "recency_days": 187, "frequency": 1, "monetary": 9470.28, "segment": "At Risk"}, {"customer_id": "CUS08232", "recency_days": 62, "frequency": 1, "monetary": 24305.66, "segment": "Loyal Customers"}, {"customer_id": "CUS08890", "recency_days": 24, "frequency": 2, "monetary": 17406.58, "segment": "Champions"}, {"customer_id": "CUS06694", "recency_days": 61, "frequency": 1, "monetary": 6821.78, "segment": "Loyal Customers"}, {"customer_id": "CUS05566", "recency_days": 0, "frequency": 1, "monetary": 35151.28, "segment": "Loyal Customers"}, {"customer_id": "CUS05290", "recency_days": 67, "frequency": 1, "monetary": 10932.73, "segment": "Loyal Customers"}, {"customer_id": "CUS00189", "recency_days": 50, "frequency": 3, "monetary": 43545.5, "segment": "Loyal Customers"}, {"customer_id": "CUS06657", "recency_days": 0, "frequency": 1, "monetary": 10338.68, "segment": "Loyal Customers"}, {"customer_id": "CUS07488", "recency_days": 135, "frequency": 1, "monetary": 11251.52, "segment": "At Risk"}, {"customer_id": "CUS05748", "recency_days": 0, "frequency": 1, "monetary": 6518.16, "segment": "Loyal Customers"}, {"customer_id": "CUS04580", "recency_days": 109, "frequency": 2, "monetary": 48302.16, "segment": "At Risk"}, {"customer_id": "CUS00229", "recency_days": 119, "frequency": 2, "monetary": 25493.46, "segment": "At Risk"}, {"customer_id": "CUS06611", "recency_days": 3, "frequency": 2, "monetary": 13631.77, "segment": "Champions"}, {"customer_id": "CUS07029", "recency_days": 184, "frequency": 1, "monetary": 6721.12, "segment": "At Risk"}, {"customer_id": "CUS03627", "recency_days": 0, "frequency": 2, "monetary": 31325.38, "segment": "Champions"}, {"customer_id": "CUS04198", "recency_days": 121, "frequency": 1, "monetary": 29068.61, "segment": "Potential Loyalist"}, {"customer_id": "CUS05645", "recency_days": 70, "frequency": 1, "monetary": 17737.44, "segment": "Loyal Customers"}, {"customer_id": "CUS06862", "recency_days": 23, "frequency": 1, "monetary": 51742.4, "segment": "Loyal Customers"}, {"customer_id": "CUS02508", "recency_days": 0, "frequency": 2, "monetary": 15201.98, "segment": "Champions"}, {"customer_id": "CUS01263", "recency_days": 139, "frequency": 3, "monetary": 34952.19, "segment": "At Risk"}, {"customer_id": "CUS01249", "recency_days": 6, "frequency": 1, "monetary": 8658.4, "segment": "New Customers"}, {"customer_id": "CUS03511", "recency_days": 33, "frequency": 3, "monetary": 61541.350000000006, "segment": "Champions"}, {"customer_id": "CUS04874", "recency_days": 41, "frequency": 1, "monetary": 18954.62, "segment": "New Customers"}, {"customer_id": "CUS00018", "recency_days": 39, "frequency": 1, "monetary": 13325.74, "segment": "New Customers"}, {"customer_id": "CUS04950", "recency_days": 0, "frequency": 1, "monetary": 10137.65, "segment": "New Customers"}, {"customer_id": "CUS00030", "recency_days": 16, "frequency": 1, "monetary": 27262.42, "segment": "New Customers"}, {"customer_id": "CUS05980", "recency_days": 136, "frequency": 2, "monetary": 25017.95, "segment": "At Risk"}, {"customer_id": "CUS07831", "recency_days": 13, "frequency": 2, "monetary": 65132.72, "segment": "Champions"}, {"customer_id": "CUS02972", "recency_days": 126, "frequency": 1, "monetary": 17949.58, "segment": "Potential Loyalist"}, {"customer_id": "CUS00853", "recency_days": 0, "frequency": 1, "monetary": 2488.86, "segment": "New Customers"}, {"customer_id": "CUS06448", "recency_days": 83, "frequency": 1, "monetary": 6292.89, "segment": "At Risk"}, {"customer_id": "CUS02763", "recency_days": 112, "frequency": 1, "monetary": 14800.67, "segment": "Lost"}, {"customer_id": "CUS07385", "recency_days": 1, "frequency": 1, "monetary": 13487.82, "segment": "Loyal Customers"}, {"customer_id": "CUS04150", "recency_days": 97, "frequency": 1, "monetary": 15972.17, "segment": "Potential Loyalist"}, {"customer_id": "CUS05821", "recency_days": 72, "frequency": 1, "monetary": 4044.17, "segment": "Loyal Customers"}, {"customer_id": "CUS05608", "recency_days": 136, "frequency": 1, "monetary": 26137.64, "segment": "At Risk"}, {"customer_id": "CUS02473", "recency_days": 61, "frequency": 1, "monetary": 7414.99, "segment": "Potential Loyalist"}, {"customer_id": "CUS01176", "recency_days": 70, "frequency": 2, "monetary": 24936.280000000002, "segment": "Loyal Customers"}, {"customer_id": "CUS00522", "recency_days": 0, "frequency": 2, "monetary": 32832.69, "segment": "Champions"}, {"customer_id": "CUS05457", "recency_days": 14, "frequency": 2, "monetary": 24715.809999999998, "segment": "Champions"}, {"customer_id": "CUS07137", "recency_days": 47, "frequency": 2, "monetary": 59669.05, "segment": "Loyal Customers"}, {"customer_id": "CUS07830", "recency_days": 121, "frequency": 1, "monetary": 44219.63, "segment": "At Risk"}, {"customer_id": "CUS08008", "recency_days": 57, "frequency": 3, "monetary": 40464.34, "segment": "Loyal Customers"}, {"customer_id": "CUS06796", "recency_days": 88, "frequency": 2, "monetary": 40315.92, "segment": "At Risk"}, {"customer_id": "CUS03564", "recency_days": 0, "frequency": 1, "monetary": 7996.83, "segment": "New Customers"}, {"customer_id": "CUS02283", "recency_days": 103, "frequency": 1, "monetary": 14102.0, "segment": "Lost"}, {"customer_id": "CUS00431", "recency_days": 83, "frequency": 1, "monetary": 11743.68, "segment": "Lost"}, {"customer_id": "CUS03446", "recency_days": 29, "frequency": 1, "monetary": 14731.82, "segment": "New Customers"}, {"customer_id": "CUS04986", "recency_days": 42, "frequency": 1, "monetary": 4764.36, "segment": "New Customers"}, {"customer_id": "CUS02650", "recency_days": 130, "frequency": 1, "monetary": 9612.5, "segment": "Lost"}, {"customer_id": "CUS08580", "recency_days": 78, "frequency": 1, "monetary": 4340.39, "segment": "Loyal Customers"}, {"customer_id": "CUS07812", "recency_days": 98, "frequency": 1, "monetary": 8407.07, "segment": "At Risk"}, {"customer_id": "CUS01731", "recency_days": 44, "frequency": 1, "monetary": 26698.68, "segment": "Potential Loyalist"}, {"customer_id": "CUS06711", "recency_days": 123, "frequency": 1, "monetary": 25790.35, "segment": "At Risk"}, {"customer_id": "CUS04656", "recency_days": 154, "frequency": 1, "monetary": 13739.18, "segment": "Lost"}, {"customer_id": "CUS00241", "recency_days": 53, "frequency": 1, "monetary": 6503.95, "segment": "Potential Loyalist"}, {"customer_id": "CUS03735", "recency_days": 0, "frequency": 2, "monetary": 60142.55, "segment": "Champions"}, {"customer_id": "CUS03761", "recency_days": 24, "frequency": 2, "monetary": 20045.48, "segment": "Champions"}, {"customer_id": "CUS04406", "recency_days": 109, "frequency": 1, "monetary": 21947.02, "segment": "Potential Loyalist"}, {"customer_id": "CUS01222", "recency_days": 0, "frequency": 2, "monetary": 45603.16, "segment": "Champions"}, {"customer_id": "CUS06428", "recency_days": 45, "frequency": 1, "monetary": 15283.27, "segment": "Loyal Customers"}, {"customer_id": "CUS03250", "recency_days": 93, "frequency": 1, "monetary": 3141.18, "segment": "Lost"}, {"customer_id": "CUS00098", "recency_days": 72, "frequency": 1, "monetary": 11103.78, "segment": "Potential Loyalist"}, {"customer_id": "CUS02183", "recency_days": 0, "frequency": 1, "monetary": 13426.31, "segment": "New Customers"}, {"customer_id": "CUS05667", "recency_days": 0, "frequency": 2, "monetary": 21236.84, "segment": "Champions"}, {"customer_id": "CUS00110", "recency_days": 38, "frequency": 1, "monetary": 21410.5, "segment": "New Customers"}, {"customer_id": "CUS01689", "recency_days": 52, "frequency": 1, "monetary": 6917.11, "segment": "Potential Loyalist"}, {"customer_id": "CUS08180", "recency_days": 35, "frequency": 2, "monetary": 33515.15, "segment": "Champions"}, {"customer_id": "CUS04273", "recency_days": 25, "frequency": 1, "monetary": 11588.62, "segment": "New Customers"}, {"customer_id": "CUS08503", "recency_days": 77, "frequency": 1, "monetary": 35879.07, "segment": "Loyal Customers"}, {"customer_id": "CUS00843", "recency_days": 57, "frequency": 1, "monetary": 29802.6, "segment": "Potential Loyalist"}, {"customer_id": "CUS03377", "recency_days": 84, "frequency": 1, "monetary": 46365.92, "segment": "Potential Loyalist"}, {"customer_id": "CUS01315", "recency_days": 124, "frequency": 1, "monetary": 30960.18, "segment": "Potential Loyalist"}, {"customer_id": "CUS03753", "recency_days": 0, "frequency": 1, "monetary": 7620.91, "segment": "New Customers"}, {"customer_id": "CUS06646", "recency_days": 37, "frequency": 3, "monetary": 53394.2, "segment": "Champions"}, {"customer_id": "CUS05550", "recency_days": 0, "frequency": 2, "monetary": 60846.71, "segment": "Champions"}, {"customer_id": "CUS03648", "recency_days": 0, "frequency": 1, "monetary": 15466.29, "segment": "New Customers"}, {"customer_id": "CUS05059", "recency_days": 0, "frequency": 1, "monetary": 13071.7, "segment": "New Customers"}, {"customer_id": "CUS06005", "recency_days": 116, "frequency": 1, "monetary": 6964.85, "segment": "At Risk"}, {"customer_id": "CUS06474", "recency_days": 0, "frequency": 1, "monetary": 5087.04, "segment": "Loyal Customers"}, {"customer_id": "CUS01434", "recency_days": 174, "frequency": 1, "monetary": 15414.99, "segment": "Potential Loyalist"}, {"customer_id": "CUS07731", "recency_days": 113, "frequency": 3, "monetary": 56352.45, "segment": "At Risk"}, {"customer_id": "CUS05390", "recency_days": 0, "frequency": 3, "monetary": 36483.15, "segment": "Champions"}, {"customer_id": "CUS06067", "recency_days": 36, "frequency": 1, "monetary": 13723.99, "segment": "Loyal Customers"}, {"customer_id": "CUS04053", "recency_days": 94, "frequency": 1, "monetary": 30056.73, "segment": "Potential Loyalist"}, {"customer_id": "CUS02973", "recency_days": 163, "frequency": 1, "monetary": 11674.23, "segment": "Lost"}, {"customer_id": "CUS06947", "recency_days": 0, "frequency": 3, "monetary": 75871.86, "segment": "Champions"}, {"customer_id": "CUS02852", "recency_days": 35, "frequency": 2, "monetary": 28588.47, "segment": "Champions"}, {"customer_id": "CUS03837", "recency_days": 81, "frequency": 2, "monetary": 46284.5, "segment": "At Risk"}, {"customer_id": "CUS04226", "recency_days": 97, "frequency": 1, "monetary": 9411.59, "segment": "Lost"}, {"customer_id": "CUS08005", "recency_days": 114, "frequency": 1, "monetary": 14093.84, "segment": "At Risk"}, {"customer_id": "CUS00387", "recency_days": 21, "frequency": 1, "monetary": 68098.71, "segment": "New Customers"}, {"customer_id": "CUS04659", "recency_days": 67, "frequency": 1, "monetary": 42809.27, "segment": "Potential Loyalist"}, {"customer_id": "CUS02015", "recency_days": 142, "frequency": 1, "monetary": 14797.37, "segment": "Lost"}, {"customer_id": "CUS08288", "recency_days": 90, "frequency": 2, "monetary": 45661.14, "segment": "At Risk"}, {"customer_id": "CUS04697", "recency_days": 53, "frequency": 1, "monetary": 37325.5, "segment": "Potential Loyalist"}, {"customer_id": "CUS00664", "recency_days": 0, "frequency": 1, "monetary": 16503.08, "segment": "New Customers"}, {"customer_id": "CUS02687", "recency_days": 0, "frequency": 1, "monetary": 26447.7, "segment": "New Customers"}, {"customer_id": "CUS01707", "recency_days": 0, "frequency": 1, "monetary": 8821.29, "segment": "New Customers"}, {"customer_id": "CUS04128", "recency_days": 77, "frequency": 1, "monetary": 58898.72, "segment": "Potential Loyalist"}, {"customer_id": "CUS02205", "recency_days": 189, "frequency": 1, "monetary": 16540.68, "segment": "Potential Loyalist"}, {"customer_id": "CUS00265", "recency_days": 11, "frequency": 1, "monetary": 29487.31, "segment": "New Customers"}, {"customer_id": "CUS03172", "recency_days": 134, "frequency": 2, "monetary": 26460.760000000002, "segment": "At Risk"}, {"customer_id": "CUS04877", "recency_days": 94, "frequency": 1, "monetary": 11626.17, "segment": "Lost"}, {"customer_id": "CUS02113", "recency_days": 114, "frequency": 2, "monetary": 97560.58, "segment": "At Risk"}, {"customer_id": "CUS00368", "recency_days": 97, "frequency": 1, "monetary": 10949.89, "segment": "Lost"}, {"customer_id": "CUS01149", "recency_days": 124, "frequency": 1, "monetary": 21787.72, "segment": "Potential Loyalist"}, {"customer_id": "CUS08300", "recency_days": 19, "frequency": 2, "monetary": 89716.06, "segment": "Champions"}, {"customer_id": "CUS07841", "recency_days": 8, "frequency": 1, "monetary": 13520.86, "segment": "Champions"}, {"customer_id": "CUS01831", "recency_days": 6, "frequency": 1, "monetary": 11696.21, "segment": "New Customers"}, {"customer_id": "CUS04718", "recency_days": 0, "frequency": 1, "monetary": 8361.81, "segment": "New Customers"}, {"customer_id": "CUS07449", "recency_days": 0, "frequency": 2, "monetary": 20287.800000000003, "segment": "Champions"}, {"customer_id": "CUS00804", "recency_days": 20, "frequency": 2, "monetary": 25624.33, "segment": "Champions"}, {"customer_id": "CUS04751", "recency_days": 30, "frequency": 1, "monetary": 14189.28, "segment": "New Customers"}, {"customer_id": "CUS04211", "recency_days": 133, "frequency": 1, "monetary": 6083.52, "segment": "Lost"}, {"customer_id": "CUS03105", "recency_days": 31, "frequency": 1, "monetary": 9915.67, "segment": "New Customers"}, {"customer_id": "CUS04606", "recency_days": 30, "frequency": 1, "monetary": 56469.16, "segment": "New Customers"}, {"customer_id": "CUS07653", "recency_days": 34, "frequency": 2, "monetary": 48608.69, "segment": "Champions"}, {"customer_id": "CUS02447", "recency_days": 88, "frequency": 1, "monetary": 44122.21, "segment": "Potential Loyalist"}, {"customer_id": "CUS06361", "recency_days": 0, "frequency": 2, "monetary": 40392.05, "segment": "Champions"}, {"customer_id": "CUS02383", "recency_days": 146, "frequency": 1, "monetary": 16200.82, "segment": "Potential Loyalist"}, {"customer_id": "CUS08090", "recency_days": 31, "frequency": 1, "monetary": 14071.61, "segment": "Champions"}, {"customer_id": "CUS03432", "recency_days": 0, "frequency": 2, "monetary": 20826.09, "segment": "Champions"}, {"customer_id": "CUS05831", "recency_days": 28, "frequency": 2, "monetary": 51697.81, "segment": "Champions"}, {"customer_id": "CUS05974", "recency_days": 132, "frequency": 2, "monetary": 59892.3, "segment": "At Risk"}, {"customer_id": "CUS02110", "recency_days": 47, "frequency": 3, "monetary": 73846.41, "segment": "Loyal Customers"}, {"customer_id": "CUS05806", "recency_days": 0, "frequency": 2, "monetary": 48757.990000000005, "segment": "Champions"}, {"customer_id": "CUS00430", "recency_days": 0, "frequency": 2, "monetary": 29903.239999999998, "segment": "Champions"}, {"customer_id": "CUS06981", "recency_days": 113, "frequency": 1, "monetary": 28755.35, "segment": "At Risk"}, {"customer_id": "CUS01290", "recency_days": 0, "frequency": 1, "monetary": 9409.66, "segment": "New Customers"}, {"customer_id": "CUS07829", "recency_days": 0, "frequency": 1, "monetary": 6312.44, "segment": "Champions"}, {"customer_id": "CUS08527", "recency_days": 21, "frequency": 2, "monetary": 34158.14, "segment": "Champions"}, {"customer_id": "CUS05658", "recency_days": 76, "frequency": 1, "monetary": 21336.55, "segment": "Loyal Customers"}, {"customer_id": "CUS04462", "recency_days": 122, "frequency": 1, "monetary": 32404.69, "segment": "Potential Loyalist"}, {"customer_id": "CUS06705", "recency_days": 0, "frequency": 1, "monetary": 10217.13, "segment": "Loyal Customers"}, {"customer_id": "CUS07591", "recency_days": 58, "frequency": 1, "monetary": 6541.34, "segment": "Loyal Customers"}, {"customer_id": "CUS04533", "recency_days": 0, "frequency": 1, "monetary": 14322.19, "segment": "New Customers"}, {"customer_id": "CUS01569", "recency_days": 139, "frequency": 1, "monetary": 31691.73, "segment": "Potential Loyalist"}, {"customer_id": "CUS01793", "recency_days": 15, "frequency": 1, "monetary": 4342.78, "segment": "New Customers"}, {"customer_id": "CUS01313", "recency_days": 35, "frequency": 1, "monetary": 11802.94, "segment": "New Customers"}, {"customer_id": "CUS02176", "recency_days": 0, "frequency": 1, "monetary": 7736.3, "segment": "New Customers"}, {"customer_id": "CUS03156", "recency_days": 73, "frequency": 1, "monetary": 11748.89, "segment": "Potential Loyalist"}, {"customer_id": "CUS06742", "recency_days": 24, "frequency": 3, "monetary": 48716.83, "segment": "Champions"}, {"customer_id": "CUS08941", "recency_days": 0, "frequency": 1, "monetary": 21905.58, "segment": "Champions"}, {"customer_id": "CUS01967", "recency_days": 33, "frequency": 1, "monetary": 4331.86, "segment": "New Customers"}, {"customer_id": "CUS06751", "recency_days": 175, "frequency": 1, "monetary": 28427.74, "segment": "At Risk"}, {"customer_id": "CUS07110", "recency_days": 148, "frequency": 1, "monetary": 44864.15, "segment": "At Risk"}, {"customer_id": "CUS07499", "recency_days": 25, "frequency": 1, "monetary": 15587.11, "segment": "Loyal Customers"}, {"customer_id": "CUS01790", "recency_days": 102, "frequency": 1, "monetary": 19843.75, "segment": "Potential Loyalist"}, {"customer_id": "CUS02296", "recency_days": 199, "frequency": 1, "monetary": 29408.19, "segment": "Potential Loyalist"}, {"customer_id": "CUS04450", "recency_days": 98, "frequency": 4, "monetary": 99621.37999999999, "segment": "At Risk"}, {"customer_id": "CUS07120", "recency_days": 43, "frequency": 2, "monetary": 85993.38, "segment": "Champions"}, {"customer_id": "CUS07873", "recency_days": 191, "frequency": 2, "monetary": 38181.41, "segment": "At Risk"}, {"customer_id": "CUS06439", "recency_days": 142, "frequency": 1, "monetary": 8722.63, "segment": "At Risk"}, {"customer_id": "CUS07573", "recency_days": 140, "frequency": 1, "monetary": 70168.22, "segment": "At Risk"}, {"customer_id": "CUS00019", "recency_days": 28, "frequency": 1, "monetary": 10483.18, "segment": "New Customers"}, {"customer_id": "CUS01318", "recency_days": 94, "frequency": 1, "monetary": 16694.83, "segment": "Potential Loyalist"}, {"customer_id": "CUS05129", "recency_days": 122, "frequency": 1, "monetary": 27731.66, "segment": "At Risk"}, {"customer_id": "CUS02545", "recency_days": 67, "frequency": 1, "monetary": 14024.47, "segment": "Potential Loyalist"}, {"customer_id": "CUS05805", "recency_days": 117, "frequency": 1, "monetary": 6380.11, "segment": "At Risk"}, {"customer_id": "CUS00752", "recency_days": 74, "frequency": 1, "monetary": 55540.47, "segment": "Potential Loyalist"}, {"customer_id": "CUS02783", "recency_days": 94, "frequency": 1, "monetary": 11643.58, "segment": "Lost"}, {"customer_id": "CUS01162", "recency_days": 0, "frequency": 1, "monetary": 39901.81, "segment": "New Customers"}, {"customer_id": "CUS02513", "recency_days": 4, "frequency": 2, "monetary": 94686.48, "segment": "Champions"}, {"customer_id": "CUS07023", "recency_days": 91, "frequency": 1, "monetary": 16531.63, "segment": "At Risk"}, {"customer_id": "CUS06259", "recency_days": 160, "frequency": 2, "monetary": 45995.3, "segment": "At Risk"}, {"customer_id": "CUS03827", "recency_days": 144, "frequency": 1, "monetary": 8022.35, "segment": "Lost"}, {"customer_id": "CUS08155", "recency_days": 137, "frequency": 1, "monetary": 6886.53, "segment": "At Risk"}, {"customer_id": "CUS00534", "recency_days": 124, "frequency": 1, "monetary": 36913.46, "segment": "Potential Loyalist"}, {"customer_id": "CUS06163", "recency_days": 144, "frequency": 1, "monetary": 5773.07, "segment": "At Risk"}, {"customer_id": "CUS02414", "recency_days": 0, "frequency": 1, "monetary": 8110.43, "segment": "New Customers"}, {"customer_id": "CUS07602", "recency_days": 71, "frequency": 1, "monetary": 6291.67, "segment": "Loyal Customers"}, {"customer_id": "CUS03823", "recency_days": 131, "frequency": 1, "monetary": 17470.4, "segment": "Potential Loyalist"}, {"customer_id": "CUS02784", "recency_days": 89, "frequency": 2, "monetary": 23712.94, "segment": "At Risk"}, {"customer_id": "CUS07360", "recency_days": 73, "frequency": 1, "monetary": 7640.66, "segment": "Loyal Customers"}, {"customer_id": "CUS03757", "recency_days": 33, "frequency": 1, "monetary": 22501.03, "segment": "New Customers"}, {"customer_id": "CUS07516", "recency_days": 0, "frequency": 1, "monetary": 28319.32, "segment": "Loyal Customers"}, {"customer_id": "CUS02584", "recency_days": 0, "frequency": 1, "monetary": 11435.27, "segment": "New Customers"}, {"customer_id": "CUS01043", "recency_days": 140, "frequency": 2, "monetary": 51631.42, "segment": "At Risk"}, {"customer_id": "CUS08373", "recency_days": 69, "frequency": 2, "monetary": 42338.51, "segment": "Loyal Customers"}, {"customer_id": "CUS06922", "recency_days": 11, "frequency": 2, "monetary": 49629.72, "segment": "Champions"}, {"customer_id": "CUS04910", "recency_days": 52, "frequency": 1, "monetary": 7219.33, "segment": "Potential Loyalist"}, {"customer_id": "CUS00944", "recency_days": 40, "frequency": 1, "monetary": 5698.45, "segment": "New Customers"}, {"customer_id": "CUS00746", "recency_days": 15, "frequency": 2, "monetary": 45080.740000000005, "segment": "Champions"}, {"customer_id": "CUS07513", "recency_days": 43, "frequency": 1, "monetary": 23597.02, "segment": "Loyal Customers"}, {"customer_id": "CUS06536", "recency_days": 115, "frequency": 1, "monetary": 37803.26, "segment": "At Risk"}, {"customer_id": "CUS04380", "recency_days": 121, "frequency": 1, "monetary": 19213.37, "segment": "Potential Loyalist"}, {"customer_id": "CUS06126", "recency_days": 35, "frequency": 1, "monetary": 18196.65, "segment": "Loyal Customers"}, {"customer_id": "CUS07379", "recency_days": 67, "frequency": 2, "monetary": 18946.83, "segment": "Loyal Customers"}, {"customer_id": "CUS08386", "recency_days": 25, "frequency": 1, "monetary": 20146.19, "segment": "Champions"}, {"customer_id": "CUS01915", "recency_days": 53, "frequency": 1, "monetary": 39542.08, "segment": "Potential Loyalist"}, {"customer_id": "CUS00318", "recency_days": 14, "frequency": 1, "monetary": 4690.85, "segment": "New Customers"}, {"customer_id": "CUS02244", "recency_days": 88, "frequency": 2, "monetary": 24082.85, "segment": "At Risk"}, {"customer_id": "CUS02033", "recency_days": 7, "frequency": 1, "monetary": 23294.06, "segment": "New Customers"}, {"customer_id": "CUS04955", "recency_days": 21, "frequency": 2, "monetary": 61442.82, "segment": "Champions"}, {"customer_id": "CUS02321", "recency_days": 40, "frequency": 1, "monetary": 2536.0, "segment": "New Customers"}, {"customer_id": "CUS07461", "recency_days": 86, "frequency": 1, "monetary": 5397.09, "segment": "At Risk"}, {"customer_id": "CUS03282", "recency_days": 148, "frequency": 2, "monetary": 18684.79, "segment": "At Risk"}, {"customer_id": "CUS06271", "recency_days": 0, "frequency": 1, "monetary": 32550.82, "segment": "Loyal Customers"}, {"customer_id": "CUS04505", "recency_days": 103, "frequency": 1, "monetary": 7061.76, "segment": "Lost"}, {"customer_id": "CUS05262", "recency_days": 0, "frequency": 1, "monetary": 37887.32, "segment": "Loyal Customers"}, {"customer_id": "CUS02330", "recency_days": 10, "frequency": 1, "monetary": 39722.42, "segment": "New Customers"}, {"customer_id": "CUS00394", "recency_days": 0, "frequency": 2, "monetary": 46115.14, "segment": "Champions"}, {"customer_id": "CUS04322", "recency_days": 113, "frequency": 2, "monetary": 76293.41, "segment": "At Risk"}, {"customer_id": "CUS00011", "recency_days": 177, "frequency": 1, "monetary": 27573.95, "segment": "Potential Loyalist"}, {"customer_id": "CUS06317", "recency_days": 80, "frequency": 1, "monetary": 4929.43, "segment": "At Risk"}, {"customer_id": "CUS01733", "recency_days": 56, "frequency": 1, "monetary": 11904.46, "segment": "Potential Loyalist"}, {"customer_id": "CUS05186", "recency_days": 0, "frequency": 1, "monetary": 4488.59, "segment": "Loyal Customers"}, {"customer_id": "CUS07942", "recency_days": 145, "frequency": 1, "monetary": 41029.59, "segment": "At Risk"}, {"customer_id": "CUS03849", "recency_days": 121, "frequency": 1, "monetary": 67284.49, "segment": "Potential Loyalist"}, {"customer_id": "CUS00420", "recency_days": 54, "frequency": 1, "monetary": 17482.32, "segment": "Potential Loyalist"}, {"customer_id": "CUS02066", "recency_days": 37, "frequency": 1, "monetary": 3721.86, "segment": "New Customers"}, {"customer_id": "CUS06331", "recency_days": 102, "frequency": 1, "monetary": 13498.84, "segment": "At Risk"}, {"customer_id": "CUS01629", "recency_days": 72, "frequency": 1, "monetary": 19589.35, "segment": "Potential Loyalist"}, {"customer_id": "CUS00489", "recency_days": 3, "frequency": 1, "monetary": 10562.37, "segment": "New Customers"}, {"customer_id": "CUS03237", "recency_days": 29, "frequency": 1, "monetary": 10941.98, "segment": "New Customers"}, {"customer_id": "CUS05327", "recency_days": 95, "frequency": 2, "monetary": 39136.369999999995, "segment": "At Risk"}, {"customer_id": "CUS02388", "recency_days": 84, "frequency": 1, "monetary": 9174.11, "segment": "Lost"}, {"customer_id": "CUS06853", "recency_days": 0, "frequency": 3, "monetary": 129965.9, "segment": "Champions"}, {"customer_id": "CUS00901", "recency_days": 7, "frequency": 4, "monetary": 35030.29, "segment": "Champions"}, {"customer_id": "CUS02819", "recency_days": 81, "frequency": 2, "monetary": 9598.119999999999, "segment": "At Risk"}, {"customer_id": "CUS01327", "recency_days": 95, "frequency": 2, "monetary": 18856.72, "segment": "At Risk"}, {"customer_id": "CUS01018", "recency_days": 49, "frequency": 1, "monetary": 11699.91, "segment": "Potential Loyalist"}, {"customer_id": "CUS01955", "recency_days": 162, "frequency": 2, "monetary": 55692.11, "segment": "At Risk"}, {"customer_id": "CUS05092", "recency_days": 71, "frequency": 2, "monetary": 66672.89, "segment": "Loyal Customers"}, {"customer_id": "CUS00471", "recency_days": 45, "frequency": 2, "monetary": 16294.759999999998, "segment": "Loyal Customers"}, {"customer_id": "CUS05449", "recency_days": 152, "frequency": 3, "monetary": 57458.56999999999, "segment": "At Risk"}, {"customer_id": "CUS08943", "recency_days": 106, "frequency": 1, "monetary": 14295.13, "segment": "At Risk"}, {"customer_id": "CUS05632", "recency_days": 0, "frequency": 1, "monetary": 5872.14, "segment": "Loyal Customers"}, {"customer_id": "CUS06080", "recency_days": 99, "frequency": 1, "monetary": 12309.19, "segment": "At Risk"}, {"customer_id": "CUS02269", "recency_days": 0, "frequency": 1, "monetary": 12323.23, "segment": "New Customers"}, {"customer_id": "CUS08357", "recency_days": 67, "frequency": 1, "monetary": 21326.57, "segment": "Loyal Customers"}, {"customer_id": "CUS00508", "recency_days": 58, "frequency": 2, "monetary": 15581.6, "segment": "Loyal Customers"}, {"customer_id": "CUS04585", "recency_days": 122, "frequency": 2, "monetary": 13969.99, "segment": "At Risk"}, {"customer_id": "CUS00607", "recency_days": 47, "frequency": 1, "monetary": 3553.74, "segment": "Potential Loyalist"}, {"customer_id": "CUS08981", "recency_days": 143, "frequency": 1, "monetary": 19852.04, "segment": "At Risk"}, {"customer_id": "CUS07075", "recency_days": 151, "frequency": 1, "monetary": 80818.24, "segment": "At Risk"}, {"customer_id": "CUS06593", "recency_days": 54, "frequency": 1, "monetary": 51050.78, "segment": "Loyal Customers"}, {"customer_id": "CUS01278", "recency_days": 35, "frequency": 1, "monetary": 51789.49, "segment": "New Customers"}, {"customer_id": "CUS03051", "recency_days": 19, "frequency": 2, "monetary": 26685.16, "segment": "Champions"}, {"customer_id": "CUS04742", "recency_days": 116, "frequency": 1, "monetary": 4186.85, "segment": "Lost"}, {"customer_id": "CUS07355", "recency_days": 47, "frequency": 1, "monetary": 12608.36, "segment": "Loyal Customers"}, {"customer_id": "CUS07803", "recency_days": 0, "frequency": 1, "monetary": 5860.41, "segment": "Champions"}, {"customer_id": "CUS02969", "recency_days": 92, "frequency": 1, "monetary": 9871.13, "segment": "Lost"}, {"customer_id": "CUS02931", "recency_days": 0, "frequency": 1, "monetary": 59626.78, "segment": "New Customers"}, {"customer_id": "CUS00644", "recency_days": 66, "frequency": 2, "monetary": 43522.62, "segment": "Loyal Customers"}, {"customer_id": "CUS00841", "recency_days": 0, "frequency": 2, "monetary": 77208.29999999999, "segment": "Champions"}, {"customer_id": "CUS00287", "recency_days": 74, "frequency": 2, "monetary": 71975.25, "segment": "Loyal Customers"}, {"customer_id": "CUS01650", "recency_days": 76, "frequency": 1, "monetary": 11464.01, "segment": "Potential Loyalist"}, {"customer_id": "CUS01067", "recency_days": 19, "frequency": 2, "monetary": 11213.43, "segment": "Champions"}, {"customer_id": "CUS08972", "recency_days": 149, "frequency": 1, "monetary": 12683.8, "segment": "At Risk"}, {"customer_id": "CUS03662", "recency_days": 77, "frequency": 1, "monetary": 6091.7, "segment": "Potential Loyalist"}, {"customer_id": "CUS00931", "recency_days": 21, "frequency": 1, "monetary": 15121.8, "segment": "New Customers"}, {"customer_id": "CUS08745", "recency_days": 0, "frequency": 1, "monetary": 14341.84, "segment": "Champions"}, {"customer_id": "CUS06624", "recency_days": 67, "frequency": 2, "monetary": 30104.449999999997, "segment": "Loyal Customers"}, {"customer_id": "CUS05155", "recency_days": 78, "frequency": 1, "monetary": 16118.52, "segment": "Loyal Customers"}, {"customer_id": "CUS01397", "recency_days": 44, "frequency": 1, "monetary": 8883.13, "segment": "Potential Loyalist"}, {"customer_id": "CUS04916", "recency_days": 0, "frequency": 3, "monetary": 70854.84, "segment": "Champions"}, {"customer_id": "CUS08032", "recency_days": 76, "frequency": 1, "monetary": 17942.72, "segment": "Loyal Customers"}, {"customer_id": "CUS02498", "recency_days": 0, "frequency": 2, "monetary": 79055.11, "segment": "Champions"}, {"customer_id": "CUS07739", "recency_days": 4, "frequency": 2, "monetary": 13972.329999999998, "segment": "Champions"}, {"customer_id": "CUS06211", "recency_days": 0, "frequency": 1, "monetary": 7967.1, "segment": "Loyal Customers"}, {"customer_id": "CUS04099", "recency_days": 0, "frequency": 1, "monetary": 57272.9, "segment": "New Customers"}, {"customer_id": "CUS05901", "recency_days": 22, "frequency": 2, "monetary": 19023.47, "segment": "Champions"}, {"customer_id": "CUS07817", "recency_days": 1, "frequency": 3, "monetary": 46332.62, "segment": "Champions"}, {"customer_id": "CUS02823", "recency_days": 2, "frequency": 1, "monetary": 12977.71, "segment": "New Customers"}, {"customer_id": "CUS02739", "recency_days": 155, "frequency": 1, "monetary": 50302.32, "segment": "Potential Loyalist"}, {"customer_id": "CUS07886", "recency_days": 197, "frequency": 1, "monetary": 16616.24, "segment": "At Risk"}, {"customer_id": "CUS04846", "recency_days": 62, "frequency": 1, "monetary": 4582.96, "segment": "Potential Loyalist"}, {"customer_id": "CUS01932", "recency_days": 39, "frequency": 3, "monetary": 32685.760000000002, "segment": "Champions"}, {"customer_id": "CUS01857", "recency_days": 0, "frequency": 2, "monetary": 61059.03, "segment": "Champions"}, {"customer_id": "CUS03260", "recency_days": 103, "frequency": 1, "monetary": 32198.47, "segment": "Potential Loyalist"}, {"customer_id": "CUS05579", "recency_days": 96, "frequency": 1, "monetary": 34453.44, "segment": "At Risk"}, {"customer_id": "CUS07459", "recency_days": 0, "frequency": 3, "monetary": 33673.59, "segment": "Champions"}, {"customer_id": "CUS00608", "recency_days": 57, "frequency": 1, "monetary": 8319.06, "segment": "Potential Loyalist"}, {"customer_id": "CUS02833", "recency_days": 25, "frequency": 1, "monetary": 8885.47, "segment": "New Customers"}, {"customer_id": "CUS07685", "recency_days": 0, "frequency": 2, "monetary": 127426.15, "segment": "Champions"}, {"customer_id": "CUS06762", "recency_days": 3, "frequency": 1, "monetary": 11784.7, "segment": "Loyal Customers"}, {"customer_id": "CUS01939", "recency_days": 154, "frequency": 1, "monetary": 4120.14, "segment": "Lost"}, {"customer_id": "CUS02370", "recency_days": 175, "frequency": 1, "monetary": 19957.74, "segment": "Potential Loyalist"}, {"customer_id": "CUS00254", "recency_days": 36, "frequency": 1, "monetary": 7548.88, "segment": "New Customers"}, {"customer_id": "CUS03679", "recency_days": 151, "frequency": 1, "monetary": 38123.44, "segment": "Potential Loyalist"}, {"customer_id": "CUS07943", "recency_days": 48, "frequency": 1, "monetary": 20489.1, "segment": "Loyal Customers"}, {"customer_id": "CUS06300", "recency_days": 104, "frequency": 1, "monetary": 17049.37, "segment": "At Risk"}, {"customer_id": "CUS01352", "recency_days": 13, "frequency": 1, "monetary": 55682.25, "segment": "New Customers"}, {"customer_id": "CUS00293", "recency_days": 111, "frequency": 1, "monetary": 15354.76, "segment": "Potential Loyalist"}, {"customer_id": "CUS04847", "recency_days": 90, "frequency": 2, "monetary": 17163.559999999998, "segment": "At Risk"}, {"customer_id": "CUS06548", "recency_days": 74, "frequency": 1, "monetary": 27462.98, "segment": "Loyal Customers"}, {"customer_id": "CUS08919", "recency_days": 46, "frequency": 1, "monetary": 5569.18, "segment": "Loyal Customers"}, {"customer_id": "CUS07543", "recency_days": 81, "frequency": 1, "monetary": 2770.92, "segment": "At Risk"}, {"customer_id": "CUS08784", "recency_days": 144, "frequency": 1, "monetary": 40391.42, "segment": "At Risk"}, {"customer_id": "CUS06380", "recency_days": 27, "frequency": 1, "monetary": 11483.27, "segment": "Loyal Customers"}, {"customer_id": "CUS08522", "recency_days": 53, "frequency": 2, "monetary": 30371.34, "segment": "Loyal Customers"}, {"customer_id": "CUS02495", "recency_days": 0, "frequency": 1, "monetary": 13805.74, "segment": "New Customers"}, {"customer_id": "CUS01744", "recency_days": 76, "frequency": 1, "monetary": 17638.59, "segment": "Potential Loyalist"}, {"customer_id": "CUS02610", "recency_days": 0, "frequency": 3, "monetary": 45247.4, "segment": "Champions"}, {"customer_id": "CUS02590", "recency_days": 61, "frequency": 1, "monetary": 4588.7, "segment": "Potential Loyalist"}, {"customer_id": "CUS00177", "recency_days": 0, "frequency": 1, "monetary": 81768.47, "segment": "New Customers"}, {"customer_id": "CUS08734", "recency_days": 176, "frequency": 2, "monetary": 67422.98000000001, "segment": "At Risk"}, {"customer_id": "CUS07429", "recency_days": 0, "frequency": 1, "monetary": 44334.22, "segment": "Loyal Customers"}, {"customer_id": "CUS02601", "recency_days": 109, "frequency": 1, "monetary": 19278.64, "segment": "Potential Loyalist"}, {"customer_id": "CUS00976", "recency_days": 199, "frequency": 1, "monetary": 23542.04, "segment": "Potential Loyalist"}, {"customer_id": "CUS05987", "recency_days": 86, "frequency": 2, "monetary": 53724.03, "segment": "At Risk"}, {"customer_id": "CUS00435", "recency_days": 15, "frequency": 2, "monetary": 53553.5, "segment": "Champions"}, {"customer_id": "CUS08679", "recency_days": 7, "frequency": 1, "monetary": 15807.86, "segment": "Champions"}, {"customer_id": "CUS00770", "recency_days": 165, "frequency": 1, "monetary": 27519.97, "segment": "Potential Loyalist"}, {"customer_id": "CUS02500", "recency_days": 93, "frequency": 3, "monetary": 31899.25, "segment": "At Risk"}, {"customer_id": "CUS00214", "recency_days": 52, "frequency": 1, "monetary": 5435.77, "segment": "Potential Loyalist"}, {"customer_id": "CUS03464", "recency_days": 0, "frequency": 1, "monetary": 22323.18, "segment": "New Customers"}, {"customer_id": "CUS08195", "recency_days": 67, "frequency": 1, "monetary": 12176.29, "segment": "Loyal Customers"}, {"customer_id": "CUS07037", "recency_days": 22, "frequency": 2, "monetary": 32320.76, "segment": "Champions"}, {"customer_id": "CUS08774", "recency_days": 63, "frequency": 1, "monetary": 5087.87, "segment": "Loyal Customers"}, {"customer_id": "CUS02290", "recency_days": 155, "frequency": 1, "monetary": 4967.27, "segment": "Lost"}, {"customer_id": "CUS00696", "recency_days": 12, "frequency": 1, "monetary": 8534.61, "segment": "New Customers"}, {"customer_id": "CUS07826", "recency_days": 103, "frequency": 1, "monetary": 3213.54, "segment": "At Risk"}, {"customer_id": "CUS06665", "recency_days": 117, "frequency": 1, "monetary": 10386.62, "segment": "At Risk"}, {"customer_id": "CUS00172", "recency_days": 0, "frequency": 1, "monetary": 12906.17, "segment": "New Customers"}, {"customer_id": "CUS04410", "recency_days": 89, "frequency": 1, "monetary": 9490.22, "segment": "Lost"}, {"customer_id": "CUS02790", "recency_days": 106, "frequency": 1, "monetary": 18242.15, "segment": "Potential Loyalist"}, {"customer_id": "CUS02677", "recency_days": 0, "frequency": 1, "monetary": 12794.8, "segment": "New Customers"}, {"customer_id": "CUS08510", "recency_days": 12, "frequency": 2, "monetary": 38252.84, "segment": "Champions"}, {"customer_id": "CUS04915", "recency_days": 41, "frequency": 1, "monetary": 14406.77, "segment": "New Customers"}, {"customer_id": "CUS02234", "recency_days": 95, "frequency": 1, "monetary": 42631.96, "segment": "Potential Loyalist"}, {"customer_id": "CUS00985", "recency_days": 46, "frequency": 1, "monetary": 23926.93, "segment": "Potential Loyalist"}, {"customer_id": "CUS08183", "recency_days": 0, "frequency": 3, "monetary": 142715.4, "segment": "Champions"}, {"customer_id": "CUS00198", "recency_days": 181, "frequency": 1, "monetary": 16672.84, "segment": "Potential Loyalist"}, {"customer_id": "CUS08156", "recency_days": 38, "frequency": 1, "monetary": 18653.73, "segment": "Champions"}, {"customer_id": "CUS05003", "recency_days": 0, "frequency": 1, "monetary": 10530.34, "segment": "New Customers"}, {"customer_id": "CUS00702", "recency_days": 0, "frequency": 1, "monetary": 6960.0, "segment": "New Customers"}, {"customer_id": "CUS07267", "recency_days": 0, "frequency": 2, "monetary": 22084.89, "segment": "Champions"}, {"customer_id": "CUS08566", "recency_days": 134, "frequency": 1, "monetary": 8201.88, "segment": "At Risk"}, {"customer_id": "CUS01824", "recency_days": 109, "frequency": 2, "monetary": 35252.76, "segment": "At Risk"}, {"customer_id": "CUS02550", "recency_days": 60, "frequency": 1, "monetary": 12393.32, "segment": "Potential Loyalist"}], "total_customers_with_orders": 3703}, "geography": [{"region": "South West", "revenue": 39346201.0, "orders": 1919, "cod_confirm_rate": 0.702, "avg_order_value": 20503.0}, {"region": "North Central", "revenue": 17377415.0, "orders": 877, "cod_confirm_rate": 0.7151, "avg_order_value": 19815.0}, {"region": "South South", "revenue": 15127920.0, "orders": 679, "cod_confirm_rate": 0.6679, "avg_order_value": 22280.0}, {"region": "North West", "revenue": 13543221.0, "orders": 674, "cod_confirm_rate": 0.7229, "avg_order_value": 20094.0}, {"region": "South East", "revenue": 11279113.0, "orders": 601, "cod_confirm_rate": 0.7129, "avg_order_value": 18767.0}, {"region": "North East", "revenue": 4958664.0, "orders": 254, "cod_confirm_rate": 0.6919, "avg_order_value": 19522.0}], "vendors": [{"vendor_id": "VND0012", "revenue": 4354216.0, "orders": 100, "total_orders": 170, "fulfillment_rate": 0.588, "vendor_name": "Electronics Hub 012", "category": "Electronics", "region": "South West", "rating": 4.5}, {"vendor_id": "VND0026", "revenue": 4055993.0, "orders": 89, "total_orders": 146, "fulfillment_rate": 0.61, "vendor_name": "Electronics Hub 026", "category": "Electronics", "region": "South South", "rating": 4.1}, {"vendor_id": "VND0067", "revenue": 3738382.0, "orders": 81, "total_orders": 130, "fulfillment_rate": 0.623, "vendor_name": "Electronics Hub 067", "category": "Electronics", "region": "South West", "rating": 3.9}, {"vendor_id": "VND0074", "revenue": 3728602.0, "orders": 91, "total_orders": 134, "fulfillment_rate": 0.679, "vendor_name": "Electronics Hub 074", "category": "Electronics", "region": "South East", "rating": 4.9}, {"vendor_id": "VND0069", "revenue": 3622502.0, "orders": 83, "total_orders": 129, "fulfillment_rate": 0.643, "vendor_name": "Electronics Hub 069", "category": "Electronics", "region": "North Central", "rating": 3.8}, {"vendor_id": "VND0056", "revenue": 3367037.0, "orders": 83, "total_orders": 134, "fulfillment_rate": 0.619, "vendor_name": "Electronics Hub 056", "category": "Electronics", "region": "North Central", "rating": 3.7}, {"vendor_id": "VND0063", "revenue": 3140997.0, "orders": 68, "total_orders": 129, "fulfillment_rate": 0.527, "vendor_name": "Electronics Hub 063", "category": "Electronics", "region": "South West", "rating": 5.0}, {"vendor_id": "VND0000", "revenue": 2699142.0, "orders": 76, "total_orders": 124, "fulfillment_rate": 0.613, "vendor_name": "Phones Hub 000", "category": "Phones & Accessories", "region": "South West", "rating": 5.0}, {"vendor_id": "VND0052", "revenue": 2661919.0, "orders": 74, "total_orders": 113, "fulfillment_rate": 0.655, "vendor_name": "Phones Hub 052", "category": "Phones & Accessories", "region": "North Central", "rating": 4.3}, {"vendor_id": "VND0080", "revenue": 2586550.0, "orders": 71, "total_orders": 117, "fulfillment_rate": 0.607, "vendor_name": "Phones Hub 080", "category": "Phones & Accessories", "region": "North West", "rating": 4.6}, {"vendor_id": "VND0016", "revenue": 2460666.0, "orders": 71, "total_orders": 112, "fulfillment_rate": 0.634, "vendor_name": "Phones Hub 016", "category": "Phones & Accessories", "region": "South West", "rating": 4.5}, {"vendor_id": "VND0020", "revenue": 2385577.0, "orders": 69, "total_orders": 101, "fulfillment_rate": 0.683, "vendor_name": "Phones Hub 020", "category": "Phones & Accessories", "region": "South West", "rating": 5.0}], "categories": [{"category": "Phones & Accessories", "revenue": 32967329.0, "orders": 963, "avg_order_value": 34234.0}, {"category": "Electronics", "revenue": 26007729.0, "orders": 595, "avg_order_value": 43710.0}, {"category": "Fashion & Apparel", "revenue": 16774020.0, "orders": 1349, "avg_order_value": 12434.0}, {"category": "Home & Living", "revenue": 13779969.0, "orders": 694, "avg_order_value": 19856.0}, {"category": "Beauty & Personal Care", "revenue": 8090067.0, "orders": 852, "avg_order_value": 9495.0}, {"category": "Groceries & Foodstuff", "revenue": 4013420.0, "orders": 551, "avg_order_value": 7284.0}]};

/* ============================================================================
   DESIGN TOKENS
   ============================================================================ */
const COLORS = {
  bg: "#0A0F0D",
  surface: "#111815",
  surfaceElevated: "#161F1B",
  border: "#233029",
  text: "#F2EFE9",
  muted: "#8C978F",
  green: "#16C169",
  greenDim: "#0E7A43",
  gold: "#E8A33D",
  coral: "#E8654F",
  teal: "#2FB6C4",
  violet: "#8D7FE8",
};

const CATEGORY_COLORS = [COLORS.green, COLORS.gold, COLORS.teal, COLORS.coral, COLORS.violet, "#5FA8D3"];
const REGION_COLORS = [COLORS.green, COLORS.teal, COLORS.gold, COLORS.violet, COLORS.coral, "#5FA8D3"];
const SEGMENT_COLORS = {
  "Champions": COLORS.green,
  "Loyal Customers": COLORS.teal,
  "Potential Loyalist": COLORS.gold,
  "New Customers": COLORS.violet,
  "At Risk": COLORS.coral,
  "Lost": "#5A5F5C",
};

const fontStack = {
  display: "'Space Grotesk', 'Archivo', ui-sans-serif, system-ui, sans-serif",
  body: "'Inter', ui-sans-serif, system-ui, sans-serif",
  mono: "'IBM Plex Mono', ui-monospace, 'SF Mono', monospace",
};

const fmtNaira = (n) => `₦${Math.round(n).toLocaleString("en-NG")}`;
const fmtNairaShort = (n) => {
  if (n >= 1_000_000) return `₦${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `₦${(n / 1_000).toFixed(0)}K`;
  return `₦${Math.round(n)}`;
};
const fmtPct = (n) => `${(n * 100).toFixed(1)}%`;

/* ============================================================================
   SMALL UI PRIMITIVES
   ============================================================================ */
function Card({ children, className = "", style = {} }) {
  return (
    <div
      className={`rounded-2xl border p-5 ${className}`}
      style={{ background: COLORS.surface, borderColor: COLORS.border, ...style }}
    >
      {children}
    </div>
  );
}

function SectionHeader({ eyebrow, title, explainer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mb-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div
            className="text-xs font-semibold tracking-widest uppercase mb-1"
            style={{ color: COLORS.green, fontFamily: fontStack.mono, letterSpacing: "0.12em" }}
          >
            {eyebrow}
          </div>
          <h2 className="text-2xl font-semibold" style={{ fontFamily: fontStack.display, color: COLORS.text }}>
            {title}
          </h2>
        </div>
        {explainer && (
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-full border shrink-0 transition-colors"
            style={{
              borderColor: open ? COLORS.green : COLORS.border,
              color: open ? COLORS.green : COLORS.muted,
              background: open ? "rgba(22,193,105,0.08)" : "transparent",
              fontFamily: fontStack.body,
            }}
          >
            <Info size={13} /> {open ? "Hide" : "What is this?"}
          </button>
        )}
      </div>
      {explainer && open && (
        <div
          className="mt-3 text-sm leading-relaxed rounded-xl border p-4"
          style={{ background: COLORS.surfaceElevated, borderColor: COLORS.border, color: COLORS.muted, fontFamily: fontStack.body }}
        >
          {explainer}
        </div>
      )}
    </div>
  );
}

function KPICard({ icon: Icon, label, value, sub, accent }) {
  return (
    <Card className="flex-1 min-w-[180px]">
      <div className="flex items-center justify-between mb-3">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{ background: `${accent}1A`, color: accent }}
        >
          <Icon size={17} />
        </div>
      </div>
      <div
        className="text-2xl font-semibold tabular-nums"
        style={{ fontFamily: fontStack.display, color: COLORS.text }}
      >
        {value}
      </div>
      <div className="text-xs mt-1" style={{ color: COLORS.muted, fontFamily: fontStack.body }}>
        {label}
      </div>
      {sub && (
        <div className="text-xs mt-2 font-medium" style={{ color: accent, fontFamily: fontStack.mono }}>
          {sub}
        </div>
      )}
    </Card>
  );
}

function CustomTooltip({ active, payload, label, formatter }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div
      className="rounded-lg border px-3 py-2 text-xs shadow-xl"
      style={{ background: COLORS.surfaceElevated, borderColor: COLORS.border, fontFamily: fontStack.mono, color: COLORS.text }}
    >
      {label && <div className="mb-1" style={{ color: COLORS.muted }}>{label}</div>}
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || COLORS.text }}>
          {p.name}: {formatter ? formatter(p.value, p.name) : p.value}
        </div>
      ))}
    </div>
  );
}

/* ============================================================================
   NAV
   ============================================================================ */
const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "funnel", label: "Sales Funnel", icon: Truck },
  { id: "cohorts", label: "Cohort Retention", icon: Users },
  { id: "rfm", label: "RFM Segments", icon: TrendingUp },
  { id: "geography", label: "Geography", icon: MapPin },
  { id: "vendors", label: "Vendors", icon: Store },
  { id: "categories", label: "Categories", icon: Package },
];

/* ============================================================================
   TICKER (signature element)
   ============================================================================ */
function MarketTicker() {
  const items = useMemo(() => {
    const topVendors = [...DATA.vendors].sort((a, b) => b.revenue - a.revenue).slice(0, 6);
    const topCats = [...DATA.categories].slice(0, 4);
    return [
      ...topVendors.map((v) => `${v.vendor_name} · ${fmtNairaShort(v.revenue)} · ${v.category}`),
      ...topCats.map((c) => `${c.category} trending · ${fmtNairaShort(c.revenue)} this period`),
    ];
  }, []);
  const doubled = [...items, ...items];

  return (
    <div
      className="overflow-hidden border-y relative"
      style={{ borderColor: COLORS.border, background: COLORS.surfaceElevated }}
    >
      <div className="flex whitespace-nowrap py-2 animate-[ticker_38s_linear_infinite]" style={{ width: "max-content" }}>
        {doubled.map((t, i) => (
          <span
            key={i}
            className="mx-6 text-xs flex items-center gap-2"
            style={{ color: COLORS.muted, fontFamily: fontStack.mono }}
          >
            <span style={{ color: COLORS.green }}>●</span> {t}
          </span>
        ))}
      </div>
      <style>{`@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </div>
  );
}

/* ============================================================================
   TAB: OVERVIEW
   ============================================================================ */
function OverviewTab() {
  const { meta, monthly_trend, categories, geography } = DATA;
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="At a glance"
        title="Business overview"
        explainer="Core KPIs for the marketplace: gross revenue from delivered orders, total orders placed across the funnel, active vendor count, and registered customers. These roll up every other tab on this dashboard."
      />
      <div className="flex flex-wrap gap-4">
        <KPICard icon={TrendingUp} label="Revenue (delivered orders)" value={fmtNairaShort(meta.total_revenue)} accent={COLORS.green} sub={`${fmtNaira(meta.total_revenue)} total`} />
        <KPICard icon={ShoppingCart} label="Orders placed" value={meta.total_orders.toLocaleString()} accent={COLORS.gold} sub={`${fmtPct(DATA.funnel.cod_confirm_rate)} COD confirmed`} />
        <KPICard icon={Store} label="Active vendors" value={meta.total_vendors} accent={COLORS.teal} />
        <KPICard icon={Users} label="Registered customers" value={meta.total_customers.toLocaleString()} accent={COLORS.violet} sub={`${DATA.rfm.total_customers_with_orders.toLocaleString()} have ordered`} />
      </div>

      <Card>
        <div className="text-sm font-medium mb-4" style={{ color: COLORS.text, fontFamily: fontStack.body }}>
          Monthly revenue & order volume
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={monthly_trend} margin={{ left: 0, right: 10, top: 5, bottom: 0 }}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={COLORS.green} stopOpacity={0.35} />
                <stop offset="100%" stopColor={COLORS.green} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} vertical={false} />
            <XAxis dataKey="month" tick={{ fill: COLORS.muted, fontSize: 11, fontFamily: fontStack.mono }} axisLine={{ stroke: COLORS.border }} tickLine={false} />
            <YAxis tickFormatter={fmtNairaShort} tick={{ fill: COLORS.muted, fontSize: 11, fontFamily: fontStack.mono }} axisLine={false} tickLine={false} width={55} />
            <Tooltip content={<CustomTooltip formatter={(v, n) => n === "revenue" ? fmtNaira(v) : v} />} />
            <Area type="monotone" dataKey="revenue" name="revenue" stroke={COLORS.green} strokeWidth={2} fill="url(#revGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <div className="text-sm font-medium mb-4" style={{ color: COLORS.text, fontFamily: fontStack.body }}>
            Revenue by category
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={categories} dataKey="revenue" nameKey="category" innerRadius={55} outerRadius={85} paddingAngle={2}>
                {categories.map((c, i) => (
                  <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} stroke={COLORS.surface} strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip formatter={(v) => fmtNaira(v)} />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2 justify-center">
            {categories.map((c, i) => (
              <div key={i} className="flex items-center gap-1.5 text-xs" style={{ color: COLORS.muted, fontFamily: fontStack.body }}>
                <span className="w-2 h-2 rounded-full" style={{ background: CATEGORY_COLORS[i % CATEGORY_COLORS.length] }} />
                {c.category}
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="text-sm font-medium mb-4" style={{ color: COLORS.text, fontFamily: fontStack.body }}>
            Revenue by region
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={geography} layout="vertical" margin={{ left: 10, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} horizontal={false} />
              <XAxis type="number" tickFormatter={fmtNairaShort} tick={{ fill: COLORS.muted, fontSize: 10, fontFamily: fontStack.mono }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="region" tick={{ fill: COLORS.text, fontSize: 11, fontFamily: fontStack.body }} axisLine={false} tickLine={false} width={95} />
              <Tooltip content={<CustomTooltip formatter={(v) => fmtNaira(v)} />} />
              <Bar dataKey="revenue" name="revenue" radius={[0, 6, 6, 0]}>
                {geography.map((_, i) => <Cell key={i} fill={REGION_COLORS[i % REGION_COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

/* ============================================================================
   TAB: FUNNEL
   ============================================================================ */
const FUNNEL_ICONS = [Eye, ShoppingCart, ArrowRight, PhoneCall, Truck, CheckCircle2];

function FunnelTab() {
  const { stages, cod_confirm_rate, delivery_success_rate, return_rate, returned } = DATA.funnel;
  const max = stages[0].count;

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Conversion"
        title="Sales funnel & COD confirmation"
        explainer={
          <>
            <p className="mb-2">
              A <strong style={{ color: COLORS.text }}>sales funnel</strong> tracks how many customers make it
              through each step of a purchase, so you can see exactly where they drop off. In a cash-on-delivery
              (COD) marketplace, the single biggest cliff isn't checkout — it's the <strong style={{ color: COLORS.gold }}>COD confirmation call</strong>,
              where a phone agent confirms the buyer still wants the item before it ships. Buyers who ordered on
              impulse or can no longer be reached fall out here.
            </p>
            <p>
              Watching this rate over time tells you whether your confirmation process, not your product, is
              the growth bottleneck.
            </p>
          </>
        }
      />

      <Card>
        <div className="space-y-3">
          {stages.map((s, i) => {
            const pct = s.count / max;
            const Icon = FUNNEL_ICONS[i];
            const prevCount = i > 0 ? stages[i - 1].count : s.count;
            const stepConv = i > 0 ? s.count / prevCount : 1;
            return (
              <div key={s.stage}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2 text-sm" style={{ color: COLORS.text, fontFamily: fontStack.body }}>
                    <Icon size={14} style={{ color: COLORS.green }} />
                    {s.stage}
                  </div>
                  <div className="flex items-center gap-3 text-xs" style={{ fontFamily: fontStack.mono }}>
                    <span style={{ color: COLORS.muted }}>{s.count.toLocaleString()}</span>
                    {i > 0 && (
                      <span style={{ color: stepConv < 0.75 ? COLORS.coral : COLORS.green }}>
                        {fmtPct(stepConv)} of prev.
                      </span>
                    )}
                  </div>
                </div>
                <div className="h-8 rounded-lg overflow-hidden" style={{ background: COLORS.surfaceElevated }}>
                  <div
                    className="h-full rounded-lg flex items-center transition-all"
                    style={{
                      width: `${pct * 100}%`,
                      background: i === 3 ? `linear-gradient(90deg, ${COLORS.gold}, ${COLORS.green})` : COLORS.greenDim,
                      minWidth: "40px",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard icon={PhoneCall} label="COD confirmation rate" value={fmtPct(cod_confirm_rate)} accent={COLORS.gold} sub="of orders placed" />
        <KPICard icon={Truck} label="Delivery success rate" value={fmtPct(delivery_success_rate)} accent={COLORS.green} sub="of COD-confirmed orders" />
        <KPICard icon={RotateCcw} label="Return rate" value={fmtPct(return_rate)} accent={COLORS.coral} sub={`${returned.toLocaleString()} orders returned`} />
      </div>
    </div>
  );
}

/* ============================================================================
   TAB: COHORTS (custom heatmap)
   ============================================================================ */
function heatColor(pct) {
  if (pct === null || pct === undefined) return "transparent";
  const clamped = Math.min(1, Math.max(0, pct / 0.3)); // scale: 30%+ retention = full intensity
  const alpha = 0.12 + clamped * 0.75;
  return `rgba(22, 193, 105, ${alpha})`;
}

function CohortsTab() {
  const cohorts = DATA.cohorts;
  const [hovered, setHovered] = useState(null);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Retention"
        title="Cohort retention"
        explainer={
          <>
            <p className="mb-2">
              A <strong style={{ color: COLORS.text }}>cohort</strong> groups customers by the month they signed
              up. Reading across a row shows what share of that signup group placed another order 1, 2, 3+ months
              later — this is the clearest way to see whether the business creates repeat buyers or just one-time
              trial purchases.
            </p>
            <p>
              Brighter green = more of that cohort was still active that month. A cohort that fades fast means
              acquisition brought in low-intent buyers; a row that stays warm means retention efforts (or product
              fit) are working.
            </p>
          </>
        }
      />
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-xs" style={{ fontFamily: fontStack.mono }}>
            <thead>
              <tr>
                <th className="text-left pb-3 pr-4 font-normal" style={{ color: COLORS.muted }}>Cohort</th>
                <th className="text-left pb-3 pr-4 font-normal" style={{ color: COLORS.muted }}>Size</th>
                {[0, 1, 2, 3, 4, 5].map((m) => (
                  <th key={m} className="text-center pb-3 px-2 font-normal" style={{ color: COLORS.muted }}>
                    M{m}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cohorts.map((c) => (
                <tr key={c.cohort}>
                  <td className="py-1 pr-4" style={{ color: COLORS.text }}>{c.cohort}</td>
                  <td className="py-1 pr-4" style={{ color: COLORS.muted }}>{c.size.toLocaleString()}</td>
                  {c.retention.map((pct, i) => (
                    <td key={i} className="p-1">
                      <div
                        onMouseEnter={() => setHovered({ cohort: c.cohort, offset: i, pct, size: c.size })}
                        onMouseLeave={() => setHovered(null)}
                        className="h-9 rounded-md flex items-center justify-center cursor-default transition-transform hover:scale-105"
                        style={{
                          background: heatColor(pct),
                          color: pct && pct > 0.15 ? "#06120A" : COLORS.muted,
                          fontWeight: pct && pct > 0.15 ? 600 : 400,
                        }}
                      >
                        {pct === null ? "—" : `${(pct * 100).toFixed(0)}%`}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 h-10 flex items-center text-xs" style={{ color: COLORS.muted, fontFamily: fontStack.body }}>
          {hovered ? (
            <span>
              <strong style={{ color: COLORS.text }}>{hovered.cohort}</strong> cohort ({hovered.size.toLocaleString()} customers) —
              {" "}{hovered.pct === null ? "no data yet" : `${(hovered.pct * 100).toFixed(1)}% were still ordering ${hovered.offset === 0 ? "in their signup month" : `${hovered.offset} month${hovered.offset > 1 ? "s" : ""} later`}`}.
            </span>
          ) : (
            <span>Hover any cell for detail.</span>
          )}
        </div>
      </Card>
    </div>
  );
}

/* ============================================================================
   TAB: RFM
   ============================================================================ */
function RfmTab() {
  const { segments, scatter } = DATA.rfm;
  const bySegment = useMemo(() => {
    const groups = {};
    scatter.forEach((p) => {
      if (!groups[p.segment]) groups[p.segment] = [];
      groups[p.segment].push(p);
    });
    return groups;
  }, [scatter]);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Segmentation"
        title="RFM customer segments"
        explainer={
          <>
            <p className="mb-2">
              <strong style={{ color: COLORS.text }}>RFM</strong> scores every customer on three axes:{" "}
              <strong style={{ color: COLORS.green }}>Recency</strong> (days since their last order — lower is
              better), <strong style={{ color: COLORS.teal }}>Frequency</strong> (how many orders they've placed),
              and <strong style={{ color: COLORS.gold }}>Monetary</strong> value (total spend). Customers are
              ranked into quintiles on each axis, then grouped into segments like <em>Champions</em> (recent,
              frequent, high-spend) or <em>At Risk</em> (used to buy often, haven't in a while).
            </p>
            <p>
              This turns "who are our customers" into a targeting list — Champions deserve loyalty perks,
              At Risk customers need a win-back campaign before they become Lost.
            </p>
          </>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {segments.map((s) => (
          <Card key={s.segment} className="!p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: SEGMENT_COLORS[s.segment] }} />
              <span className="text-sm font-medium" style={{ color: COLORS.text, fontFamily: fontStack.body }}>{s.segment}</span>
            </div>
            <div className="text-xl font-semibold" style={{ fontFamily: fontStack.display, color: COLORS.text }}>
              {s.customers.toLocaleString()}
            </div>
            <div className="text-xs mt-1" style={{ color: COLORS.muted, fontFamily: fontStack.mono }}>
              avg {fmtNairaShort(s.avg_monetary)} · {s.avg_frequency}x · {Math.round(s.avg_recency)}d ago
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="text-sm font-medium mb-4" style={{ color: COLORS.text, fontFamily: fontStack.body }}>
          Recency vs. frequency (bubble size = total spend)
        </div>
        <ResponsiveContainer width="100%" height={340}>
          <ScatterChart margin={{ left: 0, right: 20, top: 10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} />
            <XAxis
              type="number" dataKey="recency_days" name="Recency (days)"
              tick={{ fill: COLORS.muted, fontSize: 11, fontFamily: fontStack.mono }}
              axisLine={{ stroke: COLORS.border }} tickLine={false}
              label={{ value: "Recency (days since last order) →", position: "insideBottom", offset: -5, fill: COLORS.muted, fontSize: 11 }}
            />
            <YAxis
              type="number" dataKey="frequency" name="Frequency"
              tick={{ fill: COLORS.muted, fontSize: 11, fontFamily: fontStack.mono }}
              axisLine={false} tickLine={false}
              label={{ value: "Frequency (orders)", angle: -90, position: "insideLeft", fill: COLORS.muted, fontSize: 11 }}
            />
            <ZAxis type="number" dataKey="monetary" range={[30, 400]} />
            <Tooltip
              cursor={{ strokeDasharray: "3 3", stroke: COLORS.border }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const p = payload[0].payload;
                return (
                  <div className="rounded-lg border px-3 py-2 text-xs" style={{ background: COLORS.surfaceElevated, borderColor: COLORS.border, fontFamily: fontStack.mono, color: COLORS.text }}>
                    <div style={{ color: SEGMENT_COLORS[p.segment] }}>{p.segment}</div>
                    <div>{p.recency_days}d ago · {p.frequency}x · {fmtNaira(p.monetary)}</div>
                  </div>
                );
              }}
            />
            {Object.entries(bySegment).map(([seg, pts]) => (
              <Scatter key={seg} name={seg} data={pts} fill={SEGMENT_COLORS[seg]} fillOpacity={0.65} />
            ))}
          </ScatterChart>
        </ResponsiveContainer>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2 justify-center">
          {Object.keys(bySegment).map((seg) => (
            <div key={seg} className="flex items-center gap-1.5 text-xs" style={{ color: COLORS.muted, fontFamily: fontStack.body }}>
              <span className="w-2 h-2 rounded-full" style={{ background: SEGMENT_COLORS[seg] }} />
              {seg}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ============================================================================
   TAB: GEOGRAPHY
   ============================================================================ */
function GeographyTab() {
  const geo = DATA.geography;
  const maxRevenue = Math.max(...geo.map((g) => g.revenue));

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Regional performance"
        title="Geography"
        explainer="Revenue, order volume, and COD confirmation rate broken out by Nigerian region. Confirmation rate varies regionally — a persistently low rate in one region often points to a logistics or call-center coverage gap there, not a demand problem."
      />
      <div className="space-y-3">
        {geo.map((g, i) => (
          <Card key={g.region} className="!py-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: REGION_COLORS[i % REGION_COLORS.length] }} />
                <span className="text-sm font-medium" style={{ color: COLORS.text, fontFamily: fontStack.body }}>{g.region}</span>
              </div>
              <div className="flex items-center gap-4 text-xs" style={{ fontFamily: fontStack.mono }}>
                <span style={{ color: COLORS.muted }}>{g.orders.toLocaleString()} orders</span>
                <span style={{ color: COLORS.text }}>{fmtNaira(g.revenue)}</span>
                <span style={{ color: g.cod_confirm_rate >= 0.7 ? COLORS.green : COLORS.coral }}>
                  {fmtPct(g.cod_confirm_rate)} COD confirm
                </span>
              </div>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: COLORS.surfaceElevated }}>
              <div
                className="h-full rounded-full"
                style={{ width: `${(g.revenue / maxRevenue) * 100}%`, background: REGION_COLORS[i % REGION_COLORS.length] }}
              />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   TAB: VENDORS
   ============================================================================ */
function VendorsTab() {
  const vendors = DATA.vendors;
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Leaderboard"
        title="Top vendors"
        explainer="Ranked by revenue from delivered orders. Fulfillment rate is the share of that vendor's placed orders that made it all the way to delivery — a high-revenue vendor with a low fulfillment rate is a stockout or quality-control risk worth a closer look."
      />
      <Card className="!p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
              {["Vendor", "Category", "Region", "Orders", "Revenue", "Fulfillment", "Rating"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-normal" style={{ color: COLORS.muted, fontFamily: fontStack.mono }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {vendors.map((v, i) => (
              <tr key={v.vendor_id} style={{ borderBottom: i < vendors.length - 1 ? `1px solid ${COLORS.border}` : "none" }}>
                <td className="px-4 py-3" style={{ color: COLORS.text, fontFamily: fontStack.body }}>{v.vendor_name}</td>
                <td className="px-4 py-3 text-xs" style={{ color: COLORS.muted, fontFamily: fontStack.body }}>{v.category}</td>
                <td className="px-4 py-3 text-xs" style={{ color: COLORS.muted, fontFamily: fontStack.body }}>{v.region}</td>
                <td className="px-4 py-3 text-xs" style={{ color: COLORS.muted, fontFamily: fontStack.mono }}>{v.orders}</td>
                <td className="px-4 py-3 text-xs font-medium" style={{ color: COLORS.text, fontFamily: fontStack.mono }}>{fmtNairaShort(v.revenue)}</td>
                <td className="px-4 py-3 text-xs" style={{ fontFamily: fontStack.mono }}>
                  <span style={{ color: v.fulfillment_rate >= 0.7 ? COLORS.green : v.fulfillment_rate >= 0.5 ? COLORS.gold : COLORS.coral }}>
                    {fmtPct(v.fulfillment_rate)}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs" style={{ color: COLORS.gold, fontFamily: fontStack.mono }}>★ {v.rating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

/* ============================================================================
   TAB: CATEGORIES
   ============================================================================ */
function CategoriesTab() {
  const categories = DATA.categories;
  const maxRevenue = Math.max(...categories.map((c) => c.revenue));
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Product mix"
        title="Category performance"
        explainer="Revenue and average order value by product category. High AOV categories (Electronics, Phones) drive revenue per order; high-frequency categories (Fashion, Beauty) drive repeat visits — a healthy marketplace needs both."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((c, i) => (
          <Card key={c.category}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium" style={{ color: COLORS.text, fontFamily: fontStack.body }}>{c.category}</span>
              <span className="text-xs" style={{ color: COLORS.muted, fontFamily: fontStack.mono }}>{c.orders.toLocaleString()} orders</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden mb-3" style={{ background: COLORS.surfaceElevated }}>
              <div className="h-full rounded-full" style={{ width: `${(c.revenue / maxRevenue) * 100}%`, background: CATEGORY_COLORS[i % CATEGORY_COLORS.length] }} />
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-lg font-semibold" style={{ fontFamily: fontStack.display, color: COLORS.text }}>{fmtNairaShort(c.revenue)}</span>
              <span className="text-xs" style={{ color: COLORS.muted, fontFamily: fontStack.mono }}>AOV {fmtNairaShort(c.avg_order_value)}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   ROOT
   ============================================================================ */
export default function App() {
  const [tab, setTab] = useState("overview");

  const TAB_COMPONENTS = {
    overview: OverviewTab,
    funnel: FunnelTab,
    cohorts: CohortsTab,
    rfm: RfmTab,
    geography: GeographyTab,
    vendors: VendorsTab,
    categories: CategoriesTab,
  };
  const ActiveTab = TAB_COMPONENTS[tab];

  return (
    <div
      className="min-h-screen flex"
      style={{ background: COLORS.bg, fontFamily: fontStack.body }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { height: 8px; width: 8px; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 4px; }
      `}</style>

      {/* Sidebar */}
      <aside
        className="w-56 shrink-0 border-r hidden md:flex flex-col py-6 px-4"
        style={{ borderColor: COLORS.border, background: COLORS.surface }}
      >
        <div className="flex items-center gap-2 px-2 mb-8">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm"
            style={{ background: COLORS.green, color: "#06120A", fontFamily: fontStack.display }}
          >
            D
          </div>
          <div>
            <div className="text-sm font-semibold" style={{ color: COLORS.text, fontFamily: fontStack.display }}>Daha Shop</div>
            <div className="text-[10px]" style={{ color: COLORS.muted, fontFamily: fontStack.mono }}>Analytics</div>
          </div>
        </div>
        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors text-left"
                style={{
                  background: active ? "rgba(22,193,105,0.10)" : "transparent",
                  color: active ? COLORS.green : COLORS.muted,
                  fontFamily: fontStack.body,
                  fontWeight: active ? 600 : 400,
                }}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="mt-auto px-2 pt-6 text-[10px] leading-relaxed" style={{ color: COLORS.muted, fontFamily: fontStack.mono }}>
          Synthetic data · {DATA.meta.generated_at}
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile nav */}
        <div className="md:hidden flex overflow-x-auto gap-1 p-3 border-b" style={{ borderColor: COLORS.border, background: COLORS.surface }}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className="px-3 py-1.5 rounded-full text-xs whitespace-nowrap shrink-0"
              style={{
                background: tab === item.id ? COLORS.green : "transparent",
                color: tab === item.id ? "#06120A" : COLORS.muted,
                fontFamily: fontStack.body,
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <MarketTicker />

        <main className="flex-1 overflow-y-auto p-6 md:p-8 max-w-6xl w-full mx-auto">
          <ActiveTab />
        </main>
      </div>
    </div>
  );
}
