from typing import Optional, List
from pydantic import BaseModel, Field, validator


class AnalysisRequest(BaseModel):
    """Request model for initiating an analysis.

    Args:
        symbol: Financial symbol or identifier (e.g., "XAU/USD", "S&P 500")
        analysis_type: Type of analysis to perform
            - "technical": Technical analysis (trends, patterns)
            - "fundamental": Fundamental analysis (financial ratios)
            - "sentiment": Sentiment analysis (news, social media)
        parameters: Additional analysis parameters (optional)

    Returns:
        Validated analysis request ready for processing

    Raises:
        ValueError: If symbol is empty or analysis_type is invalid

    Example:
        >>> request = AnalysisRequest(
        ...    symbol="XAU/USD",
        ...    analysis_type="technical",
        ...    parameters={"period": "30d", "indicators": ["rsi", "macd"]}
        ...)
    """
    symbol: str = Field(min_length=1, max_length=20)
    analysis_type: str = Field(
        ...,
        pattern="^(technical|fundamental|sentiment)$",
        description="Type of analysis: technical, fundamental, or sentiment"
    )
    parameters: Optional[dict] = Field(default=None, description="Optional analysis parameters")

    @validator('symbol')
    def symbol_must_not_be_whitespace(cls, v):
        """Validate symbol is not just whitespace."""
        if not v.strip():
            raise ValueError('Symbol must not be whitespace')
        return v.strip()


class AnalysisResponse(BaseModel):
    """Response model for analysis results.

    Attributes:
        id: Unique analysis request ID
        symbol: The analyzed symbol
        analysis_type: Type of analysis performed
        status: Current status (pending, completed, failed)
        result: Analysis results (optional, populated when complete)
        created_at: Timestamp when request was created
        completed_at: Timestamp when analysis completed (optional)

    Example:
        >>> response = AnalysisResponse(
        ...    id=42,
        ...    symbol="XAU/USD",
        ...    analysis_type="technical",
        ...    status="completed",
        ...    result={"trend": "bullish", "confidence": 0.85},
        ...    created_at="2024-01-15T10:30:00Z",
        ...    completed_at="2024-01-15T10:35:00Z"
        ...)
    """
    id: int
    symbol: str
    analysis_type: str
    status: str
    result: Optional[dict] = None
    created_at: str
    completed_at: Optional[str] = None


class AnalysisStatus(BaseModel):
    """Model for analysis status checks.

    Args:
        analysis_id: The ID of the analysis to check

    Returns:
        Current status of the analysis

    Example:
        >>> status = AnalysisStatus(analysis_id=42)
        >>> status_dict = status.dict()
        {'analysis_id': 42}
    """
    analysis_id: int