import {
    Box,
    Button,
    Heading,
    Input,
    Stack,
    Text,
    Link,
    useToast,
    FormControl,
    FormLabel,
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


    const handleRequestOtp = async () => {
        if (!email || !/\S+@\S+\.\S+/.test(email)) {
            toast({
                title: "Invalid email",
                description: "Please enter a valid email address.",
                status: "warning",
                duration: 3000,
                isClosable: true,
            });
            return;
        }

        setLoading(true);
        try {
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
        if (!otp || isNaN(Number(otp))) {
            toast({
                title: "Invalid OTP",
                description: "Please enter a valid numeric OTP.",
                status: "warning",
                duration: 3000,
                isClosable: true,
            });
            return;
        }

        setLoading(true);
        try {
            const res = await verifyModeratorOtp({ email, otp: Number(otp) });
            router.push("/dashboard-moderator");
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
        <Box minH="100vh" bg="gray.900" display="flex" alignItems="center" justifyContent="center" px={4}>
            <Box maxW="md" w="full" p={8} bg="gray.800" rounded="2xl" shadow="xl">
                <Heading mb={6} textAlign="center" size="lg" color="teal.300">
                    Moderator Sign In
                </Heading>
                <Stack spacing={5}>
                    <FormControl isRequired>
                        <FormLabel color="gray.300">Email</FormLabel>
                        <Input
                            placeholder="Enter your email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            isDisabled={step === "otp" || loading}
                            bg="gray.700"
                            color="white"
                            borderColor="gray.600"
                            _focus={{ borderColor: "teal.400", bg: "gray.700" }}
                            _placeholder={{ color: "gray.400" }}
                        />
                    </FormControl>

                    {step === "otp" && (
                        <FormControl isRequired>
                            <FormLabel color="gray.300">OTP</FormLabel>
                            <Input
                                placeholder="Enter the OTP"
                                type="number"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                isDisabled={loading}
                                bg="gray.700"
                                color="white"
                                borderColor="gray.600"
                                _focus={{ borderColor: "teal.400", bg: "gray.700" }}
                                _placeholder={{ color: "gray.400" }}
                            />
                        </FormControl>
                    )}

                    <Button
                        colorScheme="teal"
                        isLoading={loading}
                        isDisabled={loading}
                        onClick={step === "email" ? handleRequestOtp : handleVerifyOtp}
                        size="lg"
                    >
                        {step === "email" ? "Send OTP" : "Verify OTP"}
                    </Button>
                </Stack>

                <Text mt={6} fontSize="sm" textAlign="center" color="gray.400">
                    Are you an admin?{" "}
                    <Link color="teal.300" href="/sign-in-admin" fontWeight="medium">
                        Sign in as Admin
                    </Link>
                </Text>
            </Box>
        </Box>
    );
};

export default SignInModerator;
