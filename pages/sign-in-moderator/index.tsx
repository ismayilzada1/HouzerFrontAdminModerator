import {
    Box,
    Button,
    Heading,
    Input,
    Stack,
    Text,
    Link,
    useToast,
} from "@chakra-ui/react";
import { useState } from "react";
import { useRouter } from "next/router";
import useAuthStore from "/lib/store";
import { requestModeratorOtp, verifyModeratorOtp } from "/services/authService";

const SignInModerator = () => {
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState<"email" | "otp">("email");
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const router = useRouter();

    const { setUser, setToken, setRole } = useAuthStore();

    const handleRequestOtp = async () => {
        try {
            setLoading(true);
            await requestModeratorOtp(email);
            setStep("otp");
            toast({
                title: "OTP sent",
                description: "Check your email for the verification code.",
                status: "success",
                duration: 3000,
                isClosable: true,
            });
        } catch (err) {
            toast({
                title: "Failed to send OTP",
                description: err?.message || "Something went wrong.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async () => {
        try {
            setLoading(true);
            const { token, user, role } = await verifyModeratorOtp({ email, otp });
            setUser(user);
            setToken(token);
            setRole(role);
            router.push("/dashboard");
        } catch (err) {
            toast({
                title: "Invalid OTP",
                description: err?.message || "Verification failed.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box minH="100vh" display="flex" alignItems="center" justifyContent="center" bg="gray.50" px={4}>
            <Box maxW="md" w="full" p={6} bg="white" rounded="xl" shadow="md">
                <Heading mb={6} textAlign="center" size="lg" color="teal.600">
                    Moderator Sign In
                </Heading>
                <Stack spacing={4}>
                    <Input
                        placeholder="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        isDisabled={step === "otp"}
                    />
                    {step === "otp" && (
                        <Input
                            placeholder="Enter OTP"
                            type="text"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                        />
                    )}
                    <Button
                        colorScheme="teal"
                        isLoading={loading}
                        onClick={step === "email" ? handleRequestOtp : handleVerifyOtp}
                    >
                        {step === "email" ? "Send OTP" : "Verify OTP"}
                    </Button>
                </Stack>
                <Text mt={4} fontSize="sm" textAlign="center">
                    Are you an admin?{" "}
                    <Link color="blue.500" href="/sign-in-admin">
                        Sign in as Admin
                    </Link>
                </Text>
            </Box>
        </Box>
    );
};

export default SignInModerator;
