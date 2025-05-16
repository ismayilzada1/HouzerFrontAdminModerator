import {Box, Button, Center, FormControl, FormLabel, Input, Stack, Heading, Text, Link} from '@chakra-ui/react';
import { useState } from 'react';
import { requestAdminOtp, verifyAdminOtp } from "/services/authService";
import {useRouter} from "next/router";

export default function AdminSignIn() {
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState('email'); // 'email' -> enter email, 'otp' -> enter OTP
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();

    const handleRequestOtp = async () => {
        setLoading(true);
        setError('');

        const response = await requestAdminOtp(email);

        if (response.success) {
            setStep('otp');
        } else {
            setError(response.message);
        }

        setLoading(false);
    };

    const handleVerifyOtp = async () => {
        setLoading(true);
        setError('');

        if (!otp || isNaN(Number(otp))) {
            setError("Please enter a valid numeric OTP.");
            setLoading(false);
            return;
        }

        try {
            const response = await verifyAdminOtp(email, Number(otp));

            console.log(response);
            if (response.success) {

                console.log("Admin signed in:", response.admin);
                router.push("/dashboard-admin");
            } else {
                setError(response.message);
            }
        } catch (err) {
            setError("An unexpected error occurred.");
        } finally {
            setLoading(false);
        }
    };


    return (
        <Center h="100vh" bgGradient="linear(to-r, black, gray.900)">
            <Box
                p={8}
                maxW="420px"
                w="full"
                boxShadow="xl"
                borderRadius="xl"
                bg="rgba(20, 20, 20, 0.9)"
                backdropFilter="blur(12px)"
                border="1px solid"
                borderColor="blue.400"
            >
                <Stack spacing={5}>
                    <Heading size="lg" color="blue.300" textAlign="center">
                        Ali sihdir burdan cindir
                    </Heading>
                    <Text color="gray.400" textAlign="center">
                        Secure access to the admin panel
                    </Text>

                    {error && <Text color="red.500" textAlign="center">{error}</Text>}

                    {step === 'email' ? (
                        <>
                            <FormControl id="email">
                                <FormLabel color="gray.300">Email Address</FormLabel>
                                <Input
                                    type="email"
                                    bg="gray.800"
                                    border="1px solid"
                                    borderColor="blue.500"
                                    color="white"
                                    _placeholder={{ color: 'gray.500' }}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </FormControl>
                            <Button
                                colorScheme="blue"
                                size="lg"
                                w="full"
                                _hover={{ bg: "blue.500", transform: "scale(1.05)" }}
                                onClick={handleRequestOtp}
                                isLoading={loading}
                            >
                                Request OTP
                            </Button>
                        </>
                    ) : (
                        <>
                            <FormControl id="otp">
                                <FormLabel color="gray.300">Enter OTP</FormLabel>
                                <Input
                                    type="text"
                                    bg="gray.800"
                                    border="1px solid"
                                    borderColor="blue.500"
                                    color="white"
                                    _placeholder={{ color: 'gray.500' }}
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                />
                            </FormControl>
                            <Button
                                colorScheme="blue"
                                size="lg"
                                w="full"
                                _hover={{ bg: "blue.500", transform: "scale(1.05)" }}
                                onClick={handleVerifyOtp}
                                isLoading={loading}
                            >
                                Verify OTP & Sign In
                            </Button>
                        </>
                    )}
                </Stack>
                <Text mt={4} color="gray.400" fontSize="sm" textAlign="center">
                    Are you an moderator?{" "}
                    <Link color="blue.500" href="/sign-in-moderator">
                        Sign in as Moderator
                    </Link>
                </Text>
            </Box>
        </Center>
    );
}