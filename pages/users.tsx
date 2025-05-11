import React, { useState, useEffect } from "react";
import {
    Button,
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    Box,
    useToast,
    Image,
} from "@chakra-ui/react";
import { deleteUser, getAllUsers } from "/services/userService";
import useSearchStore from "/lib/searchStore";
import PageHeader from "../components/page-header";
import {withAuth} from "../lib/withAuth"; // import your zustand search store

interface User {
    userId: string;
    name: string;
    email: string;
    status: string;
    profileImage?: string;
    phoneNumber?: string;
}

const Users: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const toast = useToast();
    const searchTerm = useSearchStore((state) => state.searchTerm);

    useEffect(() => {
        const fetchUsers = async () => {
            const { success, users } = await getAllUsers();
            if (success) {
                setUsers(users);
            } else {
                console.log("Error Getting all users");
            }
        };
        fetchUsers();
    }, []);

    const handleDeleteUser = async (userId: string) => {
        try {
            const response = await deleteUser(userId);
            if (response.success) {
                setUsers((prevUsers) =>
                    prevUsers.map((user) =>
                        user.userId === userId ? { ...user, status: "deleted" } : user
                    )
                );
                toast({
                    title: "User Deleted",
                    description: "The user has been successfully deleted.",
                    status: "success",
                    duration: 3000,
                    isClosable: true,
                });
            } else {
                throw new Error("Failed to delete user.");
            }
        } catch (error) {
            toast({
                title: "Error",
                description:
                    error.message || "An error occurred while deleting the user.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        }
    };

    const filteredUsers = searchTerm
        ? users.filter((user) => {
            const term = searchTerm.toLowerCase();
            return (
                user.name?.toLowerCase().includes(term) ||
                user.email?.toLowerCase().includes(term) ||
                user.phoneNumber?.toLowerCase().includes(term)
            );
        })
        : users;

    return (
        <Box p={6}>
            <Box mb={10}>

                <PageHeader>
                    <PageHeader.Title>User Accounts</PageHeader.Title>
                    <PageHeader.Description>
                        Use the search bar above to find a user account by name, email, or phone number.
                    </PageHeader.Description>
                </PageHeader>


            </Box>

            <Table variant="simple">
                <Thead>
                    <Tr>
                        <Th>Profile Photo</Th>
                        <Th>Name</Th>
                        <Th>Email</Th>
                        <Th>Phone Number</Th>
                        <Th>Actions</Th>
                    </Tr>
                </Thead>
                <Tbody>
                    {filteredUsers.map((user) => (
                        <Tr key={user.userId}>
                            <Td>
                                <Image
                                    src={user?.profileImage}
                                    alt={`${user.name}'s profile`}
                                    boxSize="50px"
                                    borderRadius="full"
                                    objectFit="cover"
                                />
                            </Td>
                            <Td>{user.name}</Td>
                            <Td>{user.email}</Td>
                            <Td>{user?.phoneNumber}</Td>
                            <Td>
                                {user.status !== "deleted" ? (
                                    <Button
                                        colorScheme="red"
                                        onClick={() => handleDeleteUser(user.userId)}
                                    >
                                        Delete
                                    </Button>
                                ) : (
                                    <Button isDisabled colorScheme="gray">
                                        Deleted
                                    </Button>
                                )}
                            </Td>
                        </Tr>
                    ))}
                </Tbody>
            </Table>
        </Box>
    );
};


export default withAuth(Users, ['admin']);
