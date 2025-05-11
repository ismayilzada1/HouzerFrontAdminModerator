import { Box, SimpleGrid, Text, useColorModeValue, Flex } from "@chakra-ui/react";
import { NextSeo } from "next-seo";
import PageHeader from "../components/page-header";
import { useEffect, useState } from "react";
import { withAuth } from '../lib/withAuth';
import { getDashboardStatistics } from "../services/adminService";
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    LineChart,
    Line,
    CartesianGrid,
} from "recharts";

function DashboardAdmin() {
    const [stats, setStats] = useState<any>(null);
    const bg = useColorModeValue("white", "gray.700");
    const cardBorder = useColorModeValue("gray.200", "gray.600");

    useEffect(() => {
        async function fetchData() {
            try {
                const data = await getDashboardStatistics();

                if (data && data.success) {
                    setStats(data.stats);
                } else {
                    console.warn("⚠️ data.success is false or data is missing:", data);
                }
            } catch (err) {
                console.error("❌ fetchData threw error:", err);
            }
        }
        fetchData();
    }, []);



    if (!stats) {
        return <Text p={6}>Loading statistics...</Text>;
    }

    const companyData = [
        { name: "Approved", value: stats.comanyInfo.approved },
        { name: "Rejected", value: stats.comanyInfo.rejected },
        { name: "Pending", value: stats.comanyInfo.pending },
    ];
    const announcementData = [
        { name: "Approved", value: stats.announcementInfo.approved },
        { name: "Rejected", value: stats.announcementInfo.rejected },
        { name: "Pending", value: stats.announcementInfo.pending },
        { name: "New This Week", value: stats.announcementInfo.newAddedThisWeek },
    ];

    const detailData = [
        { name: "Total", value: stats.announcementInfo.total },
        { name: "Approved by Admin", value: stats.announcementInfo.approvedByAdmin },
        { name: "Rejected by Admin", value: stats.announcementInfo.rejectedByAdmin },
    ];
    const COLORS = ["#3182ce", "#e53e3e", "#38a169"];

    return (
        <Box p={6} bg={useColorModeValue("gray.50", "gray.800")} minH="100vh">
            <NextSeo title="Dashboard" description="Admin Dashboard Overview" />
            <PageHeader>
                <PageHeader.Title>Dashboard Admin</PageHeader.Title>
                <PageHeader.Description>Platform statistics overview</PageHeader.Description>
            </PageHeader>

            <SimpleGrid columns={[1, 2, 4]} spacing={6} mb={8}>
                <Box bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" boxShadow="md" p={4}>
                    <Text fontSize="sm" color="gray.500" mb={2}>Total Users</Text>
                    <Text fontSize="2xl" fontWeight="bold">{stats.totalUsers}</Text>
                </Box>
                <Box bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" boxShadow="md" p={4}>
                    <Text fontSize="sm" color="gray.500" mb={2}>Total Moderators</Text>
                    <Text fontSize="2xl" fontWeight="bold">{stats.totalModerators}</Text>
                </Box>
                <Box bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" boxShadow="md" p={4}>
                    <Text fontSize="sm" color="gray.500" mb={2}>Admin Actions</Text>
                    <Text fontSize="2xl" fontWeight="bold">{stats.adminActivity.totalActions}</Text>
                </Box>
                <Box bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" boxShadow="md" p={4}>
                    <Text fontSize="sm" color="gray.500" mb={2}>Moderator Actions</Text>
                    <Text fontSize="2xl" fontWeight="bold">{stats.moderatorActivity.totalActions}</Text>
                </Box>
            </SimpleGrid>

            <Flex direction={["column", "row"]} gap={6}>
                <Box flex={1} bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" boxShadow="md" p={4}>
                    <Text fontSize="lg" mb={4} fontWeight="semibold">Companies Overview</Text>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={companyData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                {companyData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </Box>

                <Box flex={1} bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" boxShadow="md" p={4}>
                    <Text fontSize="lg" mb={4} fontWeight="semibold">Detailed Announcements Stats</Text>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={announcementData} margin={{ top: 0, right: 20, left: 0, bottom: 20 }}>
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="value">
                                {announcementData.map((entry, index) => (
                                    <Cell key={`bar-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </Box>
            </Flex>

            <Box mt={8} bg={bg} border="1px solid" borderColor={cardBorder} borderRadius="2xl" boxShadow="md" p={4}>
                <Text fontSize="lg" mb={4} fontWeight="semibold">Detailed Announcements Stats</Text>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={detailData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="value" stroke={COLORS[0]} activeDot={{ r: 8 }} />
                    </LineChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
}

export default withAuth(DashboardAdmin, ['admin']);
